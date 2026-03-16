# 🔬 AI Lab Result Explainer

A production-ready SaaS platform that lets users upload medical lab reports and receive AI-powered, plain-language explanations. Built with React, FastAPI, Supabase, Paddle, and Claude AI.

## Tech Stack
- **Frontend**: React 18 + Vite + Tailwind CSS + Recharts
- **Backend**: FastAPI (Python 3.11+)  
- **Database**: Supabase (PostgreSQL + Storage + Auth)
- **AI**: Anthropic Claude API (claude-sonnet-4-6)
- **Payments**: Paddle Subscriptions
- **Deployment**: Vercel (frontend) + Railway/Fly.io (backend)

## Quick Start

### Frontend
```bash
npm install
cp .env.example .env  # fill in your values
npm run dev
```

### Backend
```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env  # fill in your values
uvicorn main:app --reload --port 8000
```

### Supabase Setup
1. Create project at supabase.com
2. Run `backend/supabase_schema.sql` in SQL Editor
3. Copy Project URL + anon key to .env files

### Paddle Setup
1. Create Pro ($9/mo) and Doctor ($29/mo) products in Paddle
2. Add Vendor ID + API key to .env
3. Set webhook URL: `https://your-api.com/webhooks/paddle`

## Demo Mode
Works without external services — uses localStorage for auth/data and rule-based fallback for AI analysis.

## Deploy to Vercel
```bash
npm i -g vercel
vercel
# Set env vars in Vercel dashboard
```

See README for full documentation, API reference, and environment variable guide.
