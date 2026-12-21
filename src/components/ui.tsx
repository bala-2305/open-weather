import { Info, Radio } from 'lucide-react';

export function SourceBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
      <Radio className="h-3 w-3 animate-pulse" />
      {label}
    </span>
  );
}

export function MetricCard({
  label,
  value,
  sublabel,
  accentClass = 'text-slate-100',
  icon,
}: {
  label: string;
  value: string;
  sublabel?: string;
  accentClass?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="glass-card rounded-2xl p-4 transition-colors">
      <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-400">
        <span>{label}</span>
        {icon && <span className="text-slate-500">{icon}</span>}
      </div>
      <div className={`mt-2 text-2xl font-semibold tracking-tight ${accentClass}`}>{value}</div>
      {sublabel && <div className="mt-1 text-xs text-slate-400">{sublabel}</div>}
    </div>
  );
}

export function MethodologyNote({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <div className="flex items-start gap-2.5 rounded-xl border border-slate-700/60 bg-slate-900/50 px-3.5 py-2.5 text-xs text-slate-300">
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
      <span>
        <strong className="font-medium text-slate-200">Source: </strong>
        {text}
      </span>
    </div>
  );
}

export const chartTooltipStyle = {
  backgroundColor: 'rgba(2, 6, 23, 0.94)',
  border: '1px solid rgba(148, 163, 184, 0.2)',
  borderRadius: '12px',
  color: '#e2e8f0',
  fontSize: '12px',
  boxShadow: '0 12px 30px rgba(0,0,0,0.45)',
};
