import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Share2, MessageSquare, Heart, Brain, FileText, CheckCircle, TrendingUp, TrendingDown, Minus, Copy, ChevronDown, ChevronUp, Shield, Printer } from 'lucide-react';
import { useState, useRef } from 'react';
import Layout from '../components/layout/Layout';
import HealthScoreRing from '../components/dashboard/HealthScoreRing';
import TestResultCard from '../components/dashboard/TestResultCard';
import { useReports } from '../context/ReportContext';

const CATEGORY_ICONS = {
  Blood: '🩸',
  Metabolic: '⚡',
  Lipids: '💛',
  Liver: '🟤',
  Kidney: '🫘',
  Thyroid: '🦋',
  Vitamins: '☀️',
  Hormones: '🔬',
  Other: '📊',
};

function SectionTitle({ icon, title }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span className="text-xl">{icon}</span>
      <h2 className="text-xl font-display font-bold text-surface-900">{title}</h2>
    </div>
  );
}

export default function Results() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getReport } = useReports();
  const [copiedQuestions, setCopiedQuestions] = useState(false);
  const printRef = useRef();

  const report = getReport(id);

  if (!report) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <FileText className="w-16 h-16 text-surface-300 mx-auto mb-4" />
          <h2 className="text-2xl font-display font-bold text-surface-700 mb-2">Report Not Found</h2>
          <p className="text-surface-500 mb-6">This report doesn't exist or has been deleted.</p>
          <Link to="/history" className="btn btn-primary">View All Reports</Link>
        </div>
      </Layout>
    );
  }

  // Group results by category
  const categories = {};
  report.results?.forEach(r => {
    const cat = r.category || 'Other';
    if (!categories[cat]) categories[cat] = [];
    categories[cat].push(r);
  });

  const abnormal = report.results?.filter(r => r.status !== 'normal') || [];
  const normal = report.results?.filter(r => r.status === 'normal') || [];

  const copyQuestions = () => {
    const text = report.questions?.map((q, i) => `${i + 1}. ${q}`).join('\n');
    navigator.clipboard.writeText(text || '');
    setCopiedQuestions(true);
    setTimeout(() => setCopiedQuestions(false), 2000);
  };

  const handlePrint = () => window.print();

  const handleDownloadPDF = () => {
    // In production, use jsPDF or server-side PDF generation
    handlePrint();
  };

  const statusSummary = {
    normal: normal.length,
    abnormal: abnormal.length,
    total: report.results?.length || 0,
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 py-8" ref={printRef}>
        {/* Top navigation */}
        <div className="flex items-center justify-between mb-8 no-print">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-surface-500 hover:text-surface-900 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <div className="flex items-center gap-2">
            <button onClick={handleDownloadPDF} className="btn btn-outline text-sm py-2 px-4">
              <Download className="w-4 h-4" /> Download PDF
            </button>
            <button onClick={handlePrint} className="btn btn-ghost text-sm py-2 px-4">
              <Printer className="w-4 h-4" /> Print
            </button>
          </div>
        </div>

        {/* Report header */}
        <div className="bg-white rounded-3xl border border-surface-100 shadow-sm p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-medium bg-primary-100 text-primary-700 px-2.5 py-1 rounded-full">
                  {report.type === 'pdf' ? 'PDF Report' : report.type === 'image' ? 'Image Report' : 'Manual Entry'}
                </span>
                <span className="text-xs text-surface-400">{report.date}</span>
              </div>
              <h1 className="text-2xl font-display font-bold text-surface-900">{report.title}</h1>
              <div className="flex items-center gap-4 mt-3 text-sm">
                <span className="flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle className="w-4 h-4" /> {statusSummary.normal} Normal
                </span>
                {statusSummary.abnormal > 0 && (
                  <span className="flex items-center gap-1.5 text-amber-600">
                    <TrendingUp className="w-4 h-4" /> {statusSummary.abnormal} Need Attention
                  </span>
                )}
                <span className="text-surface-400">{statusSummary.total} Tests Total</span>
              </div>
            </div>
            <HealthScoreRing score={report.healthScore} size={130} />
          </div>

          {/* AI Summary */}
          {report.aiSummary && (
            <div className="mt-6 p-4 bg-gradient-to-r from-primary-50 to-primary-100/50 rounded-2xl border border-primary-100">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-primary-600 flex items-center justify-center flex-shrink-0">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-primary-900 mb-1">AI Analysis Summary</p>
                  <p className="text-sm text-primary-800 leading-relaxed">{report.aiSummary}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Needs Attention — highlighted */}
        {abnormal.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">⚠️</span>
              <h2 className="text-xl font-display font-bold text-surface-900">Needs Attention</h2>
              <span className="bg-amber-100 text-amber-700 text-xs font-semibold px-2 py-0.5 rounded-full">{abnormal.length}</span>
            </div>
            <div className="space-y-3">
              {abnormal.map((r, i) => (
                <TestResultCard key={r.id} result={r} index={i} />
              ))}
            </div>
          </div>
        )}

        {/* Results by category */}
        {Object.entries(categories).map(([cat, tests]) => (
          <div key={cat} className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">{CATEGORY_ICONS[cat] || '📊'}</span>
              <h2 className="text-xl font-display font-bold text-surface-900">{cat}</h2>
              <span className="text-xs text-surface-400">{tests.length} tests</span>
            </div>
            <div className="space-y-3">
              {tests.map((r, i) => (
                <TestResultCard key={r.id} result={r} index={i} />
              ))}
            </div>
          </div>
        ))}

        {/* Doctor Questions */}
        {report.questions?.length > 0 && (
          <div className="bg-white rounded-3xl border border-surface-100 shadow-sm p-6 mb-6">
            <div className="flex items-center justify-between mb-5">
              <SectionTitle icon="💬" title="Questions to Ask Your Doctor" />
              <button onClick={copyQuestions} className="btn btn-outline text-sm py-2 px-3">
                {copiedQuestions ? (
                  <><CheckCircle className="w-4 h-4 text-emerald-600" /> Copied!</>
                ) : (
                  <><Copy className="w-4 h-4" /> Copy All</>
                )}
              </button>
            </div>
            <div className="space-y-3">
              {report.questions.map((q, i) => (
                <div key={i} className="flex items-start gap-3 p-3.5 bg-surface-50 rounded-xl hover:bg-primary-50 transition-colors">
                  <span className="w-7 h-7 rounded-full bg-primary-100 text-primary-700 text-xs flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-sm text-surface-700 leading-relaxed">{q}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Lifestyle Recommendations */}
        {report.recommendations?.length > 0 && (
          <div className="bg-white rounded-3xl border border-surface-100 shadow-sm p-6 mb-6">
            <SectionTitle icon="🌿" title="Lifestyle Recommendations" />
            <div className="grid sm:grid-cols-2 gap-3">
              {report.recommendations.map((rec, i) => (
                <div key={i} className="flex items-start gap-3 p-3.5 bg-emerald-50 rounded-xl border border-emerald-100">
                  <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-emerald-800 leading-relaxed">{rec}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Medical disclaimer */}
        <div className="medical-disclaimer rounded-2xl p-5 mb-6">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-amber-800 mb-1">Medical Disclaimer</p>
              <p className="text-sm text-amber-700 leading-relaxed">
                This AI-generated analysis is for informational purposes only and does not constitute medical advice. Always consult a qualified healthcare provider before making health decisions based on these results. Do not use this report to self-diagnose or self-treat.
              </p>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 no-print">
          <Link to="/upload" className="btn btn-primary">
            <FileText className="w-4 h-4" /> Analyze Another Report
          </Link>
          <Link to="/history" className="btn btn-outline">
            View All Reports
          </Link>
          <button onClick={handleDownloadPDF} className="btn btn-ghost">
            <Download className="w-4 h-4" /> Download PDF
          </button>
        </div>
      </div>
    </Layout>
  );
}
