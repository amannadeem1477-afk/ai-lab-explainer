import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Search, Filter, Calendar, Trash2, Eye, TrendingUp, Plus, BarChart2, ChevronDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Layout from '../components/layout/Layout';
import { useReports } from '../context/ReportContext';

export default function History() {
  const { reports, deleteReport } = useReports();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = reports
    .filter(r => r.title?.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'score') return b.healthScore - a.healthScore;
      return a.title?.localeCompare(b.title);
    });

  const scoreData = reports.slice(0, 6).reverse().map(r => ({
    name: r.date?.slice(5),
    score: r.healthScore,
    fill: r.healthScore >= 80 ? '#10b981' : r.healthScore >= 60 ? '#2e97a7' : '#f59e0b',
  }));

  const avgScore = reports.length
    ? Math.round(reports.reduce((sum, r) => sum + (r.healthScore || 0), 0) / reports.length)
    : 0;

  const handleDelete = (id) => {
    if (confirmDelete === id) {
      deleteReport(id);
      setConfirmDelete(null);
    } else {
      setConfirmDelete(id);
      setTimeout(() => setConfirmDelete(null), 3000);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#2e97a7';
    if (score >= 40) return '#f59e0b';
    return '#ef4444';
  };

  const typeLabels = { pdf: 'PDF', image: 'Image', manual: 'Manual' };
  const typeBg = { pdf: 'bg-blue-50 text-blue-700', image: 'bg-purple-50 text-purple-700', manual: 'bg-emerald-50 text-emerald-700' };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-surface-900 mb-1">Report History</h1>
            <p className="text-surface-500 text-sm">{reports.length} report{reports.length !== 1 ? 's' : ''} analyzed</p>
          </div>
          <Link to="/upload" className="btn btn-primary">
            <Plus className="w-4 h-4" /> New Report
          </Link>
        </div>

        {/* Summary cards + trend */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-surface-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-lg text-surface-900">Health Score Trend</h2>
              <span className="text-xs text-surface-400">Last {Math.min(reports.length, 6)} reports</span>
            </div>
            {scoreData.length > 0 ? (
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={scoreData} barSize={32}>
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={28} />
                  <Tooltip
                    contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '10px', fontSize: '12px' }}
                    formatter={v => [`${v}/100`, 'Health Score']}
                  />
                  <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                    {scoreData.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-40 flex items-center justify-center text-surface-300">
                <BarChart2 className="w-12 h-12" />
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-surface-100 shadow-sm p-5">
              <p className="text-sm text-surface-500 mb-1">Average Health Score</p>
              <p className="text-4xl font-display font-bold" style={{ color: getScoreColor(avgScore) }}>{avgScore}</p>
              <p className="text-xs text-surface-400 mt-1">Across all reports</p>
            </div>
            <div className="bg-white rounded-2xl border border-surface-100 shadow-sm p-5">
              <p className="text-sm text-surface-500 mb-1">Total Reports</p>
              <p className="text-4xl font-display font-bold text-surface-900">{reports.length}</p>
              <p className="text-xs text-surface-400 mt-1">All time</p>
            </div>
            <div className="bg-white rounded-2xl border border-surface-100 shadow-sm p-5">
              <p className="text-sm text-surface-500 mb-1">Latest Report</p>
              <p className="text-sm font-semibold text-surface-900 mt-1 truncate">{reports[0]?.title || '—'}</p>
              <p className="text-xs text-surface-400 mt-0.5">{reports[0]?.date || '—'}</p>
            </div>
          </div>
        </div>

        {/* Search and filter */}
        <div className="bg-white rounded-2xl border border-surface-100 shadow-sm p-6">
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search reports..."
                className="w-full pl-9 pr-4 py-2.5 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
              />
            </div>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="border border-surface-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
            >
              <option value="date">Sort by Date</option>
              <option value="score">Sort by Score</option>
              <option value="title">Sort by Title</option>
            </select>
          </div>

          {/* Reports list */}
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <FileText className="w-16 h-16 text-surface-200 mx-auto mb-4" />
              <h3 className="text-lg font-display font-semibold text-surface-600 mb-2">
                {search ? 'No reports match your search' : 'No reports yet'}
              </h3>
              <p className="text-surface-400 text-sm mb-6">
                {search ? 'Try a different search term' : 'Upload your first lab report to get started'}
              </p>
              {!search && (
                <Link to="/upload" className="btn btn-primary">Upload Report</Link>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map(r => (
                <div
                  key={r.id}
                  className="flex items-center justify-between p-4 rounded-2xl border border-surface-100 hover:border-primary-200 hover:bg-primary-50/30 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6 text-primary-500" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-surface-900 text-sm">{r.title}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeBg[r.type] || typeBg.manual}`}>
                          {typeLabels[r.type] || 'Report'}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-surface-400">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {r.date}</span>
                        <span>{r.results?.length || 0} tests analyzed</span>
                        {r.results && (
                          <span className="text-amber-600">
                            {r.results.filter(t => t.status !== 'normal').length} need attention
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Health score */}
                    <div className="text-center hidden sm:block">
                      <p className="text-xl font-bold font-display" style={{ color: getScoreColor(r.healthScore) }}>
                        {r.healthScore}
                      </p>
                      <p className="text-xs text-surface-400">Score</p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link to={`/results/${r.id}`} className="p-2 rounded-xl hover:bg-primary-100 text-primary-600 transition-colors" title="View">
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => handleDelete(r.id)}
                        className={`p-2 rounded-xl transition-colors ${confirmDelete === r.id ? 'bg-red-100 text-red-600' : 'hover:bg-red-50 text-surface-400 hover:text-red-500'}`}
                        title={confirmDelete === r.id ? 'Click again to confirm' : 'Delete'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
