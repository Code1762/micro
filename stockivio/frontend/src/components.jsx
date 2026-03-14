import React from 'react';
import { ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown, Activity, AlertCircle, ShieldAlert, Zap } from 'lucide-react';

/* ── Ticker Tape ── */
export function TickerTape({ items }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative w-full overflow-hidden border-b py-2 select-none" style={{borderColor:'rgba(30,58,100,0.4)',background:'rgba(2,8,23,0.8)',backdropFilter:'blur(10px)'}}>
      <div className="flex animate-ticker whitespace-nowrap">
        {doubled.map((s, i) => {
          const up = s.change >= 0;
          return (
            <span key={i} className="inline-flex items-center gap-2 mx-5 text-xs font-mono shrink-0">
              <span className="text-slate-300 font-semibold tracking-wide">{s.symbol}</span>
              <span className="text-slate-400">{s.price?.toLocaleString()}</span>
              <span className={up ? 'text-emerald-400' : 'text-rose-400'}>
                {up ? '▲' : '▼'} {Math.abs(s.change).toFixed(2)}%
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/* ── Sparkline ── */
export function Sparkline({ data, color }) {
  if (!data || data.length < 2) return null;
  const min = Math.min(...data), max = Math.max(...data), range = max - min || 1;
  const pts = data.map((d, i) => `${(i / (data.length - 1)) * 100},${100 - ((d - min) / range) * 100}`).join(' ');
  return (
    <svg viewBox="0 -5 100 110" className="w-full h-14" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`sg${color?.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.3}/>
          <stop offset="100%" stopColor={color} stopOpacity={0}/>
        </linearGradient>
      </defs>
      <polygon fill={`url(#sg${color?.replace('#','')})`} points={`0,100 ${pts} 100,100`}/>
      <polyline fill="none" stroke={color} strokeWidth="2.5" points={pts}/>
    </svg>
  );
}

/* ── Circular Gauge ── */
export function CircularGauge({ value }) {
  const r = 38, circ = 2 * Math.PI * r;
  const color = value > 60 ? '#10B981' : value < 40 ? '#F43F5E' : '#F59E0B';
  const label = value > 60 ? 'Bullish' : value < 40 ? 'Bearish' : 'Neutral';
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={r} stroke="#0f1f38" strokeWidth="10" fill="transparent"/>
          <circle cx="50" cy="50" r={r} stroke={color} strokeWidth="10" fill="transparent"
            strokeDasharray={circ} strokeDashoffset={circ - (value/100)*circ}
            strokeLinecap="round" style={{transition:'stroke-dashoffset 1.4s cubic-bezier(0.16,1,0.3,1)'}}/>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-black text-white font-mono">{value}</span>
          <span className="text-xs text-slate-500">/100</span>
        </div>
      </div>
      <span className="text-sm font-bold tracking-wide" style={{color}}>{label}</span>
    </div>
  );
}

/* ── Action Badge ── */
export function ActionBadge({ action, confidence }) {
  const cfg = {
    BUY:  { bg:'rgba(16,185,129,0.12)', border:'rgba(16,185,129,0.35)', color:'#34D399' },
    SELL: { bg:'rgba(244,63,94,0.12)',  border:'rgba(244,63,94,0.35)',  color:'#FB7185' },
    HOLD: { bg:'rgba(245,158,11,0.12)', border:'rgba(245,158,11,0.35)', color:'#FCD34D' },
  };
  const c = cfg[action] || cfg.HOLD;
  return (
    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold" style={{background:c.bg,border:`1px solid ${c.border}`,color:c.color}}>
      <span className="w-2 h-2 rounded-full animate-pulse" style={{background:c.color}}/>
      AI: {action}
      <span className="text-xs font-normal opacity-60">{confidence}% conf.</span>
    </span>
  );
}

/* ── Stat Card ── */
export function StatCard({ label, value, icon: Icon, color = '#60A5FA' }) {
  return (
    <div className="flex flex-col gap-1 px-5 py-4 border-r last:border-0 min-w-[110px]" style={{borderColor:'rgba(30,58,100,0.35)'}}>
      <div className="flex items-center gap-1.5">
        {Icon && <Icon size={11} style={{color}} />}
        <span className="text-xs text-slate-500 uppercase tracking-wider font-medium">{label}</span>
      </div>
      <span className="text-sm font-bold text-white font-mono">{value ?? 'N/A'}</span>
    </div>
  );
}

/* ── Skeleton ── */
export function Skeleton({ className = '' }) {
  return <div className={`shimmer rounded-2xl ${className}`} />;
}
export function LoadingSkeleton() {
  return (
    <div className="space-y-5 animate-fade-up">
      <div className="glass rounded-2xl h-20" />
      <div className="glass rounded-2xl h-14" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Skeleton className="h-52" />
        <Skeleton className="h-52" />
        <Skeleton className="h-52" />
      </div>
      <Skeleton className="h-72" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
      </div>
    </div>
  );
}

/* ── Candlestick Bar ── */
export function CandleBar(props) {
  const { x, y, width, height, payload } = props;
  if (!payload) return null;
  const { open: o, close: c, high: h, low: l } = payload;
  const isUp = c >= o;
  const fill = isUp ? '#10B981' : '#F43F5E';
  const allP = [o, c, h, l];
  const dMin = Math.min(...allP), dMax = Math.max(...allP);
  const scale = height / (dMax - dMin || 1);
  const bodyTop = y + (isUp ? (dMax - c) : (dMax - o)) * scale;
  const bodyH = Math.max(Math.abs(c - o) * scale, 1);
  const wickX = x + width / 2;
  return (
    <g>
      <line x1={wickX} y1={y} x2={wickX} y2={y + height} stroke={fill} strokeWidth={1}/>
      <rect x={x + 1} y={bodyTop} width={Math.max(width - 2, 1)} height={bodyH} fill={fill} rx={1}/>
    </g>
  );
}

/* ── Tooltips ── */
export function PriceTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-xl px-4 py-3 text-xs shadow-2xl" style={{border:'1px solid rgba(59,130,246,0.3)'}}>
      <p className="text-slate-400 mb-1">{label}</p>
      <p className="text-emerald-400 font-bold text-sm font-mono">₹{payload[0]?.value?.toFixed(2)}</p>
      {payload[1] && <p className="text-blue-400 font-mono text-xs mt-1">SMA20: ₹{payload[1]?.value?.toFixed(2)}</p>}
    </div>
  );
}
export function OHLCTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  if (!d) return null;
  return (
    <div className="glass rounded-xl px-4 py-3 text-xs shadow-2xl space-y-1" style={{border:'1px solid rgba(59,130,246,0.3)'}}>
      <p className="text-slate-300 font-semibold mb-2">{label}</p>
      {[['O', d.open, '#94a3b8'], ['H', d.high, '#34D399'], ['L', d.low, '#FB7185'], ['C', d.close, '#fff'], ['Vol', (d.volume/1e6).toFixed(2)+'M', '#60A5FA']].map(([k, v, col]) => (
        <p key={k} style={{color:col}}>{k}: <span className="text-white font-mono">{k==='Vol'?v:`₹${v}`}</span></p>
      ))}
    </div>
  );
}
export function VolTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-xl px-4 py-3 text-xs shadow-2xl" style={{border:'1px solid rgba(59,130,246,0.3)'}}>
      <p className="text-slate-400 mb-1">{label}</p>
      <p className="text-blue-400 font-bold font-mono">{(payload[0]?.value/1e6).toFixed(2)}M</p>
    </div>
  );
}
export function MacdTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const v = payload[0]?.value;
  return (
    <div className="glass rounded-xl px-4 py-3 text-xs shadow-2xl" style={{border:'1px solid rgba(59,130,246,0.3)'}}>
      <p className="text-slate-400 mb-1">Period {label}</p>
      <p className={`font-bold font-mono ${v >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{v}</p>
    </div>
  );
}
