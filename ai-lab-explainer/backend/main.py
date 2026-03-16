"""
AI Lab Result Explainer — FastAPI Backend
Handles: auth, report upload, AI analysis, Paddle webhooks, report CRUD
"""

from fastapi import FastAPI, HTTPException, Depends, UploadFile, File, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel, EmailStr
from typing import Optional, List
import os
import json
import base64
import httpx
from datetime import datetime, timedelta
import jwt
from supabase import create_client, Client
import anthropic

app = FastAPI(
    title="AI Lab Result Explainer API",
    description="Backend API for analyzing medical lab reports with AI",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Config ────────────────────────────────────────────────────────────────────
SUPABASE_URL = os.getenv("SUPABASE_URL", "")
SUPABASE_KEY = os.getenv("SUPABASE_ANON_KEY", "")
ANTHROPIC_API_KEY = os.getenv("ANTHROPIC_API_KEY", "")
JWT_SECRET = os.getenv("JWT_SECRET", "your-jwt-secret-change-in-production")
PADDLE_API_KEY = os.getenv("PADDLE_API_KEY", "")
PADDLE_WEBHOOK_SECRET = os.getenv("PADDLE_WEBHOOK_SECRET", "")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY) if SUPABASE_URL else None
ai_client = anthropic.Anthropic(api_key=ANTHROPIC_API_KEY) if ANTHROPIC_API_KEY else None
security = HTTPBearer(auto_error=False)


# ── Models ────────────────────────────────────────────────────────────────────
class SignUpRequest(BaseModel):
    email: EmailStr
    password: str
    name: str


class SignInRequest(BaseModel):
    email: EmailStr
    password: str


class LabTest(BaseModel):
    name: str
    value: float
    unit: str
    normal_min: float
    normal_max: float
    category: str = "Other"


class ManualReportRequest(BaseModel):
    title: str
    tests: List[LabTest]


class PaddleWebhookPayload(BaseModel):
    alert_name: str
    email: Optional[str] = None
    subscription_id: Optional[str] = None
    subscription_plan_id: Optional[str] = None
    status: Optional[str] = None


# ── Auth helpers ──────────────────────────────────────────────────────────────
def create_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "exp": datetime.utcnow() + timedelta(days=30),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm="HS256")


def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    if not credentials:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(credentials.credentials, JWT_SECRET, algorithms=["HS256"])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")


# ── Auth endpoints ────────────────────────────────────────────────────────────
@app.post("/auth/signup")
async def sign_up(body: SignUpRequest):
    if not supabase:
        # Demo mode
        return {
            "token": create_token("demo-user", body.email),
            "user": {"id": "demo-user", "email": body.email, "name": body.name, "plan": "free"},
        }
    result = supabase.auth.sign_up({"email": body.email, "password": body.password})
    if result.user:
        # Store additional profile
        supabase.table("profiles").upsert({
            "id": result.user.id, "email": body.email, "name": body.name, "plan": "free"
        }).execute()
        token = create_token(result.user.id, body.email)
        return {"token": token, "user": {"id": result.user.id, "email": body.email, "name": body.name, "plan": "free"}}
    raise HTTPException(status_code=400, detail="Registration failed")


@app.post("/auth/signin")
async def sign_in(body: SignInRequest):
    if not supabase:
        return {
            "token": create_token("demo-user", body.email),
            "user": {"id": "demo-user", "email": body.email, "name": body.email.split("@")[0], "plan": "pro"},
        }
    result = supabase.auth.sign_in_with_password({"email": body.email, "password": body.password})
    if result.user:
        profile = supabase.table("profiles").select("*").eq("id", result.user.id).single().execute()
        token = create_token(result.user.id, body.email)
        return {"token": token, "user": profile.data or {"id": result.user.id, "email": body.email, "plan": "free"}}
    raise HTTPException(status_code=401, detail="Invalid credentials")


# ── Reports ───────────────────────────────────────────────────────────────────
@app.get("/reports")
async def get_reports(user=Depends(verify_token)):
    if not supabase:
        return {"reports": [], "message": "Demo mode — connect Supabase for persistence"}
    result = supabase.table("reports").select("*").eq("user_id", user["sub"]).order("created_at", desc=True).execute()
    return {"reports": result.data}


@app.post("/reports/analyze/manual")
async def analyze_manual(body: ManualReportRequest, user=Depends(verify_token)):
    """Analyze manually entered lab values"""
    analysis = await run_ai_analysis(body.tests)
    report = {
        "user_id": user["sub"],
        "title": body.title,
        "type": "manual",
        "results": analysis["results"],
        "health_score": analysis["health_score"],
        "ai_summary": analysis["ai_summary"],
        "recommendations": analysis["recommendations"],
        "questions": analysis["questions"],
        "created_at": datetime.utcnow().isoformat(),
    }
    if supabase:
        saved = supabase.table("reports").insert(report).execute()
        return {"report": saved.data[0]}
    return {"report": {**report, "id": f"demo-{int(datetime.utcnow().timestamp())}"}}


@app.post("/reports/analyze/file")
async def analyze_file(
    file: UploadFile = File(...),
    title: str = "Lab Report",
    user=Depends(verify_token)
):
    """Analyze uploaded PDF or image lab report"""
    content = await file.read()
    analysis = await run_file_analysis(content, file.content_type, title)
    report = {
        "user_id": user["sub"],
        "title": title,
        "type": "file",
        "results": analysis["results"],
        "health_score": analysis["health_score"],
        "ai_summary": analysis["ai_summary"],
        "recommendations": analysis["recommendations"],
        "questions": analysis["questions"],
        "created_at": datetime.utcnow().isoformat(),
    }
    if supabase:
        saved = supabase.table("reports").insert(report).execute()
        return {"report": saved.data[0]}
    return {"report": {**report, "id": f"demo-{int(datetime.utcnow().timestamp())}"}}


@app.get("/reports/{report_id}")
async def get_report(report_id: str, user=Depends(verify_token)):
    if not supabase:
        raise HTTPException(status_code=404, detail="Report not found")
    result = supabase.table("reports").select("*").eq("id", report_id).eq("user_id", user["sub"]).single().execute()
    if not result.data:
        raise HTTPException(status_code=404, detail="Report not found")
    return {"report": result.data}


@app.delete("/reports/{report_id}")
async def delete_report(report_id: str, user=Depends(verify_token)):
    if not supabase:
        return {"success": True}
    supabase.table("reports").delete().eq("id", report_id).eq("user_id", user["sub"]).execute()
    return {"success": True}


# ── AI Analysis ───────────────────────────────────────────────────────────────
ANALYSIS_SYSTEM_PROMPT = """You are a medical AI assistant specializing in laboratory test interpretation.
Analyze the provided lab results and return ONLY valid JSON with this exact structure:
{
  "results": [
    {
      "id": "t1",
      "name": "Test name",
      "value": 0.0,
      "unit": "unit",
      "normalMin": 0.0,
      "normalMax": 0.0,
      "status": "normal|high|low|critical",
      "category": "Blood|Metabolic|Lipids|Liver|Kidney|Thyroid|Vitamins|Hormones|Other",
      "explanation": "Clear 2-3 sentence explanation in plain language for a non-medical person"
    }
  ],
  "healthScore": 75,
  "aiSummary": "2-3 sentence overall summary emphasizing key findings",
  "recommendations": ["Specific actionable recommendation 1", "..."],
  "questions": ["Question to ask your doctor 1", "..."]
}

Rules:
- Provide 4-6 recommendations and 4-5 doctor questions
- healthScore: 100=perfect, 80+=good, 60+=fair, below 60=needs attention
- status is "critical" for values severely outside range
- Explanations should be empathetic and in plain English
- Always include a note to consult a healthcare provider
"""


async def run_ai_analysis(tests: List[LabTest]) -> dict:
    tests_json = [{"name": t.name, "value": t.value, "unit": t.unit,
                   "normalMin": t.normal_min, "normalMax": t.normal_max,
                   "category": t.category} for t in tests]
    
    if not ai_client:
        return generate_fallback(tests_json)

    try:
        message = ai_client.messages.create(
            model="claude-sonnet-4-6",
            max_tokens=2000,
            system=ANALYSIS_SYSTEM_PROMPT,
            messages=[{"role": "user", "content": f"Analyze these lab results:\n{json.dumps(tests_json, indent=2)}"}],
        )
        text = message.content[0].text
        clean = text.strip().removeprefix("```json").removesuffix("```").strip()
        return json.loads(clean)
    except Exception as e:
        print(f"AI analysis error: {e}")
        return generate_fallback(tests_json)


async def run_file_analysis(content: bytes, content_type: str, title: str) -> dict:
    if not ai_client:
        return generate_fallback([])

    try:
        b64 = base64.standard_b64encode(content).decode("utf-8")
        media_type = content_type if content_type in ["image/jpeg", "image/png", "image/gif", "image/webp"] else "image/jpeg"

        message = ai_client.messages.create(
            model="claude-sonnet-4-6",
            max_tokens=3000,
            system=ANALYSIS_SYSTEM_PROMPT + "\nFirst extract all lab values visible in the document, then analyze them.",
            messages=[{
                "role": "user",
                "content": [
                    {"type": "image", "source": {"type": "base64", "media_type": media_type, "data": b64}},
                    {"type": "text", "text": f"This is a lab report titled '{title}'. Extract all lab test results and analyze them. Return ONLY JSON."}
                ]
            }],
        )
        text = message.content[0].text
        clean = text.strip().removeprefix("```json").removesuffix("```").strip()
        return json.loads(clean)
    except Exception as e:
        print(f"File analysis error: {e}")
        return generate_fallback([])


def generate_fallback(tests: list) -> dict:
    results = []
    for i, t in enumerate(tests):
        status = "high" if t["value"] > t["normalMax"] else "low" if t["value"] < t["normalMin"] else "normal"
        results.append({
            "id": f"t{i+1}", **t,
            "status": status,
            "explanation": f"Your {t['name']} level is {t['value']} {t['unit']}. Normal range is {t['normalMin']}–{t['normalMax']} {t['unit']}. Please consult your healthcare provider."
        })
    
    abnormal_count = sum(1 for r in results if r["status"] != "normal")
    score = max(40, 100 - abnormal_count * 15)
    
    return {
        "results": results,
        "healthScore": score,
        "aiSummary": "Lab analysis complete. Please consult your healthcare provider for a comprehensive interpretation.",
        "recommendations": [
            "Maintain a balanced, nutrient-rich diet",
            "Exercise at least 150 minutes per week",
            "Stay hydrated with 8+ glasses of water daily",
            "Get 7-9 hours of quality sleep",
            "Schedule a follow-up with your doctor",
        ],
        "questions": [
            "Are any of these results a concern given my age and health history?",
            "What follow-up tests do you recommend?",
            "Should I make dietary or lifestyle changes?",
            "When should I schedule my next blood panel?",
        ]
    }


# ── Paddle Webhooks ───────────────────────────────────────────────────────────
PLAN_MAP = {
    "pro_01": "pro",
    "doc_01": "doctor",
}

@app.post("/webhooks/paddle")
async def paddle_webhook(payload: dict):
    """Handle Paddle subscription events"""
    alert_name = payload.get("alert_name", "")
    email = payload.get("email", "")
    plan_id = payload.get("subscription_plan_id", "")
    
    if alert_name in ("subscription_created", "subscription_updated") and supabase:
        plan = PLAN_MAP.get(str(plan_id), "pro")
        supabase.table("profiles").update({"plan": plan}).eq("email", email).execute()
    
    elif alert_name == "subscription_cancelled" and supabase:
        supabase.table("profiles").update({"plan": "free"}).eq("email", email).execute()
    
    return {"success": True}


# ── Health check ──────────────────────────────────────────────────────────────
@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "supabase": bool(supabase),
        "ai": bool(ai_client),
        "timestamp": datetime.utcnow().isoformat(),
    }


@app.get("/")
async def root():
    return {"message": "AI Lab Result Explainer API", "version": "1.0.0", "docs": "/docs"}
