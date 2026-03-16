import { useState } from 'react';
import { ChevronDown, ChevronUp, TrendingUp, TrendingDown, Minus, AlertTriangle, CheckCircle } from 'lucide-react';

const STATUS_CONFIG = {
  normal: {
    badge: 'badge-normal',
    icon: CheckCircle,
    color: '#059669',
    label: 'Normal',
    bgColor: '#d1fae5',
  },
  high: {
    badge: 'badge-high',
    icon: TrendingUp,
    color: '#dc2626',
    label: 'High',
    bgColor: '#fee2e2',
  },
  low: {
    badge: 'badge-low',
    icon: TrendingDown,
    color: '#d97706',
    label: 'Low',
    bgColor: '#fef3c7',
  },
  critical: {
    badge: 'badge-critical',
    icon: AlertTriangle,
    color: '#9333ea',
    label: 'Critical',
    bgColor: '#fce7f3',
  },
};

function ValueBar({ value, min, max, status }) {
  const range = max - min;
  const extended = range * 0.2;
  const displayMin = min - extended;
  const displayMax = max + extended;
  const displayRange = displayMax - displayMin;
  
  const valuePercent = Math.min(100, Math.max(0, ((value - displayMin) / displayRange) * 100));
  const normalMinPercent = Math.max(0, ((min - displayMin) / displayRange) * 100);
  const normalMaxPercent = Math.min(100, ((max - displayMin) / displayRange) * 100);

  const colors = {
    normal: '#10b981',
    high: '#ef4444',
    low: '#f59e0b',
    critical: '#9333ea',
  };

  return (
    <div className="mt-3">
      <div className="relative h-6 bg-surface-100 rounded-full overflow-hidden">
        {/* Normal zone */}
        <div
          className="absolute top-0 h-full bg-emerald-100 opacity-60 rounded"
          style={{ left: `${normalMinPercent}%`, width: `${normalMaxPercent - normalMinPercent}%` }}
        />
        {/* Value indicator */}
        <div
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-white shadow-md transition-all"
          style={{ left: `calc(${valuePercent}% - 6px)`, background: colors[status] || '#64748b' }}
        />
      </div>
      <div className="flex justify-between text-xs text-surface-400 mt-1">
        <span>{min}</span>
        <span className="text-surface-500 font-medium">Normal: {min}–{max}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

export default function TestResultCard({ result, index = 0 }) {
  const [expanded, setExpanded] = useState(false);
  const config = STATUS_CONFIG[result.status] || STATUS_CONFIG.normal;
  const Icon = config.icon;

  return (
    <div
      className={`bg-white rounded-2xl border transition-all duration-300 animate-fade-up delay-${Math.min(index * 100, 500)}`}
      style={{
        borderColor: expanded ? config.color + '30' : '#e2e8f0',
        boxShadow: expanded ? `0 4px 20px ${config.color}15` : '0 1px 3px rgba(0,0,0,0.06)',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between p-4 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: config.bgColor }}>
            <Icon className="w-5 h-5" style={{ color: config.color }} />
          </div>
          <div>
            <h4 className="font-semibold text-surface-900 text-sm">{result.name}</h4>
            <p className="text-xs text-surface-400">{result.category}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-lg font-bold font-mono" style={{ color: config.color }}>
              {result.value}
              <span className="text-sm font-normal text-surface-400 ml-1">{result.unit}</span>
            </p>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${config.badge}`}>
              {config.label}
            </span>
          </div>
          <button className="p-1 rounded-lg hover:bg-surface-100 transition-colors">
            {expanded ? <ChevronUp className="w-4 h-4 text-surface-400" /> : <ChevronDown className="w-4 h-4 text-surface-400" />}
          </button>
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="px-4 pb-4 border-t border-surface-100 pt-4 animate-fade-in">
          <ValueBar value={result.value} min={result.normalMin} max={result.normalMax} status={result.status} />
          
          {result.explanation && (
            <div className="mt-4 p-3 bg-surface-50 rounded-xl">
              <p className="text-sm text-surface-600 leading-relaxed">
                <span className="font-semibold text-surface-700">AI Explanation: </span>
                {result.explanation}
              </p>
            </div>
          )}

          <div className="mt-3 flex items-center gap-4 text-xs text-surface-400">
            <span>Normal range: <strong className="text-surface-600">{result.normalMin} – {result.normalMax} {result.unit}</strong></span>
            <span>Your value: <strong style={{ color: config.color }}>{result.value} {result.unit}</strong></span>
          </div>
        </div>
      )}
    </div>
  );
}
