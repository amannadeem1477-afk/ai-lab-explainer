import { Link } from 'react-router-dom';
import { Upload, FileText, TrendingUp, MessageSquare, Calendar, ArrowRight, Plus, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import Layout from '../components/layout/Layout';
import HealthScoreRing from '../components/dashboard/HealthScoreRing';
import { useAuth } from '../context/AuthContext';
import { useReports } from '../context/ReportContext';

const TREND_DATA = [
  { month: 'Oct', hemoglobin: 12.8, glucose: 98, cholesterol: 210 },
  { month: 'Nov', hemoglobin: 13.0, glucose: 102, cholesterol: 205 },
  { month: 'Dec', hemoglobin: 12.9, glucose: 100, cholesterol: 208 },
  { month: 'Jan', hemoglobin: 13.1, glucose: 103, cholesterol: 200 },
  { month: 'Feb', hemoglobin: 13.3, glucose: 101, cholesterol: 198 },
  { month: 'Mar', hemoglobin: 13.2, glucose: 105, cholesterol: 198 },
];

const QUESTIONS = [
  'Is my hemoglobin level a concern given my energy levels?',
  'Should I start iron supplements for my slightly low hemoglobin?',
  'What dietary changes can reduce my borderline high glucose?',
  'How often should I retest my CBC panel?',
];

const RECOMMENDATIONS = [
  { icon: '🥬', text: 'Increase iron-rich foods: spinach, lentils, red meat' },
  { icon: '🏃', text: '150 min moderate aerobic exercise weekly' },
  { icon: '🩺', text: 'Schedule follow-up CBC in 3 months' },
  { icon: '🌿', text: 'Reduce processed carbs and sugary drinks' },
  { icon: '☀️', text: 'Vitamin D supplementation (2000 IU/day)' },
];

function StatCard({ icon: Icon, label, value, sub, color }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-surface-100 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: color + '15' }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
      </div>
      <p className="text-2xl font-bold font-display text-surface-900">{value}</p>
      <p className="text-sm font-medium text-surface-700 mt-1">{label}</p>
      {sub && <p className="text-xs text-surface-400 mt-0.5">{sub}</p>}
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const { reports } = useReports();

  const recentReports = reports.slice(0, 3);
  const latestReport = reports[0];
  const abnormalCount = latestReport?.results?.filter(r => r.status !== 'normal').length || 0;
  const normalCount = latestReport?.results?.filter(r => r.status === 'normal').length || 0;

  const planLimits = { free: '3/month', pro: 'Unlimited', doctor: 'Unlimited' };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-display font-bold text-surface-900">
              Good day, <span className="gradient-text">{user?.name}</span> 👋
            </h1>
            <p className="text-surface-500 text-sm mt-1">Here's your health overview</p>
          </div>
          <Link to="/upload" className="btn btn-primary">
            <Plus className="w-4 h-4" />
            New Report
          </Link>
        </div>

        {/* Plan notice for free users */}
        {user?.plan === 'free' && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
              <p className="text-sm text-amber-800">
                <strong>Free Plan:</strong> {user?.reportsUsed || 0}/3 reports used this month.{' '}
                <Link to="/pricing" className="font-semibold underline">Upgrade to Pro</Link> for unlimited reports.
              </p>
            </div>
          </div>
        )}

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard icon={FileText} label="Total Reports" value={reports.length} sub="All time" color="#2e97a7" />
          <StatCard icon={CheckCircle} label="Normal Results" value={normalCount} sub="Latest report" color="#059669" />
          <StatCard icon={AlertTriangle} label="Needs Attention" value={abnormalCount} sub="Latest report" color="#f59e0b" />
          <StatCard icon={TrendingUp} label="Analyses" value={planLimits[user?.plan || 'free']} sub="Plan limit" color="#7c3aed" />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Health Score Card */}
            {latestReport && (
              <div className="bg-white rounded-2xl border border-surface-100 shadow-sm p-6">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="font-display font-bold text-xl text-surface-900">Latest Health Score</h2>
                    <p className="text-sm text-surface-400 mt-0.5">{latestReport.title} · {latestReport.date}</p>
                  </div>
                  <Link to={`/results/${latestReport.id}`} className="btn btn-outline text-xs py-1.5 px-3">
                    View Details <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                <div className="flex items-center gap-8">
                  <HealthScoreRing score={latestReport.healthScore} size={140} />
                  <div className="flex-1">
                    <div className="grid grid-cols-2 gap-3">
                      {latestReport.results?.slice(0, 4).map(r => (
                        <div key={r.id} className="p-3 bg-surface-50 rounded-xl">
                          <p className="text-xs text-surface-400">{r.name}</p>
                          <p className="font-bold font-mono text-surface-900">{r.value} <span className="text-xs font-normal text-surface-400">{r.unit}</span></p>
                          <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${
                            r.status === 'normal' ? 'badge-normal' : r.status === 'high' ? 'badge-high' : 'badge-low'
                          }`}>
                            {r.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* AI Summary */}
                <div className="mt-5 p-4 bg-primary-50 rounded-xl border border-primary-100">
                  <p className="text-sm text-primary-800 leading-relaxed">
                    <span className="font-semibold">AI Summary: </span>
                    {latestReport.aiSummary}
                  </p>
                </div>
              </div>
            )}

            {/* Health Trends Chart */}
            <div className="bg-white rounded-2xl border border-surface-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-bold text-xl text-surface-900">Health Trends</h2>
                <p className="text-xs text-surface-400">Last 6 months</p>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={TREND_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={30} />
                  <Tooltip
                    contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '12px', fontSize: '12px' }}
                  />
                  <Line type="monotone" dataKey="hemoglobin" stroke="#2e97a7" strokeWidth={2.5} dot={{ r: 4 }} name="Hemoglobin (g/dL)" />
                  <Line type="monotone" dataKey="glucose" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4 }} name="Glucose (mg/dL)" />
                  <Line type="monotone" dataKey="cholesterol" stroke="#7c3aed" strokeWidth={2.5} dot={{ r: 4 }} name="Cholesterol (mg/dL)" />
                </LineChart>
              </ResponsiveContainer>
              <div className="flex items-center gap-6 mt-3 justify-center">
                {[
                  { color: '#2e97a7', label: 'Hemoglobin' },
                  { color: '#f59e0b', label: 'Glucose' },
                  { color: '#7c3aed', label: 'Cholesterol' },
                ].map(l => (
                  <div key={l.label} className="flex items-center gap-1.5">
                    <div className="w-3 h-2 rounded-full" style={{ background: l.color }} />
                    <span className="text-xs text-surface-500">{l.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Report History */}
            <div className="bg-white rounded-2xl border border-surface-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display font-bold text-xl text-surface-900">Recent Reports</h2>
                <Link to="/history" className="text-sm text-primary-600 font-medium hover:underline flex items-center gap-1">
                  View All <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="space-y-3">
                {recentReports.map(r => (
                  <Link key={r.id} to={`/results/${r.id}`} className="flex items-center justify-between p-4 bg-surface-50 rounded-xl hover:bg-surface-100 transition-colors group">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-medium text-surface-900 text-sm">{r.title}</p>
                        <p className="text-xs text-surface-400 flex items-center gap-1 mt-0.5">
                          <Calendar className="w-3 h-3" /> {r.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-center">
                        <p className="text-lg font-bold font-display text-primary-600">{r.healthScore}</p>
                        <p className="text-xs text-surface-400">Score</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-surface-300 group-hover:text-primary-500 transition-colors" />
                    </div>
                  </Link>
                ))}
                {reports.length === 0 && (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 text-surface-300 mx-auto mb-3" />
                    <p className="text-surface-500 text-sm">No reports yet. Upload your first lab report!</p>
                    <Link to="/upload" className="btn btn-primary mt-4 text-sm">Upload Report</Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Doctor Questions */}
            <div className="bg-white rounded-2xl border border-surface-100 shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare className="w-5 h-5 text-primary-600" />
                <h3 className="font-display font-bold text-lg text-surface-900">Ask Your Doctor</h3>
              </div>
              <p className="text-xs text-surface-400 mb-4">AI-generated questions based on your results:</p>
              <div className="space-y-2.5">
                {QUESTIONS.map((q, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 bg-surface-50 rounded-xl">
                    <span className="w-5 h-5 bg-primary-100 text-primary-700 rounded-full text-xs flex items-center justify-center font-bold mt-0.5 flex-shrink-0">
                      {i + 1}
                    </span>
                    <p className="text-xs text-surface-600 leading-relaxed">{q}</p>
                  </div>
                ))}
              </div>
              <button className="btn btn-outline w-full mt-4 text-sm py-2">
                Copy All Questions
              </button>
            </div>

            {/* Lifestyle Recommendations */}
            <div className="bg-white rounded-2xl border border-surface-100 shadow-sm p-6">
              <h3 className="font-display font-bold text-lg text-surface-900 mb-4">Recommendations</h3>
              <div className="space-y-3">
                {RECOMMENDATIONS.map((r, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-xl">{r.icon}</span>
                    <p className="text-sm text-surface-600 leading-relaxed">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Upload */}
            <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-6 text-white">
              <Upload className="w-8 h-8 text-primary-200 mb-3" />
              <h3 className="font-display font-bold text-xl mb-2">Upload New Report</h3>
              <p className="text-primary-200 text-sm mb-4">Get instant AI analysis of your latest lab results</p>
              <Link to="/upload" className="btn bg-white text-primary-700 hover:bg-primary-50 w-full justify-center text-sm py-2.5">
                Upload Now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
