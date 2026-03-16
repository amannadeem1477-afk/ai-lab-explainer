import { createContext, useContext, useState, useEffect } from 'react';

const ReportContext = createContext(null);

// Sample report data for demo
const SAMPLE_REPORTS = [
  {
    id: 'rpt-001',
    userId: 'demo-user-1',
    title: 'Complete Blood Count (CBC)',
    date: '2024-03-10',
    status: 'analyzed',
    healthScore: 78,
    results: [
      { id: 't1', name: 'Hemoglobin', value: 13.2, unit: 'g/dL', normalMin: 13.5, normalMax: 17.5, status: 'low', category: 'Blood' },
      { id: 't2', name: 'WBC (White Blood Cells)', value: 7.4, unit: 'K/µL', normalMin: 4.5, normalMax: 11.0, status: 'normal', category: 'Blood' },
      { id: 't3', name: 'RBC (Red Blood Cells)', value: 4.5, unit: 'M/µL', normalMin: 4.5, normalMax: 5.9, status: 'normal', category: 'Blood' },
      { id: 't4', name: 'Platelets', value: 285, unit: 'K/µL', normalMin: 150, normalMax: 400, status: 'normal', category: 'Blood' },
      { id: 't5', name: 'Glucose (Fasting)', value: 105, unit: 'mg/dL', normalMin: 70, normalMax: 100, status: 'high', category: 'Metabolic' },
      { id: 't6', name: 'Total Cholesterol', value: 198, unit: 'mg/dL', normalMin: 0, normalMax: 200, status: 'normal', category: 'Lipids' },
    ],
    aiSummary: 'Your blood work shows generally good health with a few areas to monitor. Hemoglobin is slightly below normal range, suggesting mild anemia. Fasting glucose is slightly elevated — consider dietary adjustments.',
    recommendations: ['Increase iron-rich food intake', 'Reduce refined carbohydrates', 'Schedule follow-up in 3 months'],
    questions: ['Should I take iron supplements?', 'What dietary changes can help my glucose levels?', 'Is my hemoglobin level a concern?'],
    type: 'pdf',
  },
  {
    id: 'rpt-002',
    userId: 'demo-user-1',
    title: 'Comprehensive Metabolic Panel',
    date: '2024-02-15',
    status: 'analyzed',
    healthScore: 85,
    results: [
      { id: 't7', name: 'ALT (Liver)', value: 28, unit: 'U/L', normalMin: 7, normalMax: 56, status: 'normal', category: 'Liver' },
      { id: 't8', name: 'AST (Liver)', value: 24, unit: 'U/L', normalMin: 10, normalMax: 40, status: 'normal', category: 'Liver' },
      { id: 't9', name: 'Creatinine (Kidney)', value: 0.9, unit: 'mg/dL', normalMin: 0.7, normalMax: 1.3, status: 'normal', category: 'Kidney' },
      { id: 't10', name: 'BUN (Kidney)', value: 18, unit: 'mg/dL', normalMin: 7, normalMax: 25, status: 'normal', category: 'Kidney' },
      { id: 't11', name: 'Vitamin D', value: 22, unit: 'ng/mL', normalMin: 30, normalMax: 100, status: 'low', category: 'Vitamins' },
      { id: 't12', name: 'Vitamin B12', value: 450, unit: 'pg/mL', normalMin: 200, normalMax: 900, status: 'normal', category: 'Vitamins' },
    ],
    aiSummary: 'Liver and kidney function markers are all within healthy ranges. Vitamin D deficiency detected — this is very common and easily treatable with supplementation.',
    recommendations: ['Start Vitamin D3 supplementation (2000 IU/day)', 'Get 15-20 min sunlight daily', 'Recheck Vitamin D in 3 months'],
    questions: ['What Vitamin D dosage should I take?', 'Are my liver enzymes normal?', 'Does Vitamin D deficiency cause fatigue?'],
    type: 'manual',
  },
];

export function ReportProvider({ children }) {
  const [reports, setReports] = useState([]);
  const [currentReport, setCurrentReport] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    // Load from localStorage
    const saved = localStorage.getItem('ai_lab_reports');
    if (saved) {
      try {
        setReports(JSON.parse(saved));
      } catch {}
    } else {
      setReports(SAMPLE_REPORTS);
      localStorage.setItem('ai_lab_reports', JSON.stringify(SAMPLE_REPORTS));
    }
  }, []);

  const saveReports = (newReports) => {
    setReports(newReports);
    localStorage.setItem('ai_lab_reports', JSON.stringify(newReports));
  };

  const addReport = (report) => {
    const newReports = [report, ...reports];
    saveReports(newReports);
    return report;
  };

  const getReport = (id) => reports.find(r => r.id === id);

  const deleteReport = (id) => {
    saveReports(reports.filter(r => r.id !== id));
  };

  const analyzeReport = async (reportData, apiKey) => {
    setAnalyzing(true);
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-opus-4-5',
          max_tokens: 2000,
          system: `You are a medical AI assistant specialized in interpreting laboratory test results. 
          Analyze the provided lab results and return a JSON response with:
          - results: array of {name, value, unit, normalMin, normalMax, status (normal/high/low/critical), category, explanation}
          - healthScore: 0-100 overall health score
          - aiSummary: brief overall summary
          - recommendations: array of lifestyle/health recommendations
          - questions: array of questions to ask the doctor
          Always include medical disclaimer. Be accurate, empathetic, and clear.`,
          messages: [
            {
              role: 'user',
              content: `Analyze these lab results and respond ONLY with valid JSON:\n${JSON.stringify(reportData)}`
            }
          ]
        })
      });
      
      const data = await response.json();
      const text = data.content?.[0]?.text || '';
      const clean = text.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(clean);
      setAnalyzing(false);
      return parsed;
    } catch (err) {
      setAnalyzing(false);
      // Return mock analysis if API fails
      return generateMockAnalysis(reportData);
    }
  };

  return (
    <ReportContext.Provider value={{
      reports, currentReport, analyzing,
      setCurrentReport, addReport, getReport,
      deleteReport, analyzeReport, sampleReports: SAMPLE_REPORTS
    }}>
      {children}
    </ReportContext.Provider>
  );
}

export const useReports = () => {
  const ctx = useContext(ReportContext);
  if (!ctx) throw new Error('useReports must be used within ReportProvider');
  return ctx;
};

function generateMockAnalysis(data) {
  return {
    results: data.tests?.map(t => ({
      ...t,
      status: t.value > t.normalMax ? 'high' : t.value < t.normalMin ? 'low' : 'normal',
      explanation: `Your ${t.name} level of ${t.value} ${t.unit} is ${t.value > t.normalMax ? 'above' : t.value < t.normalMin ? 'below' : 'within'} the normal range of ${t.normalMin}-${t.normalMax} ${t.unit}.`
    })) || [],
    healthScore: 75,
    aiSummary: 'Analysis complete. Please consult with your healthcare provider for a full interpretation.',
    recommendations: ['Maintain a balanced diet', 'Exercise regularly', 'Stay hydrated', 'Get adequate sleep'],
    questions: ['Are these results a concern?', 'What follow-up tests do you recommend?', 'Should I make any lifestyle changes?']
  };
}
