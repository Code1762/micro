import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  AreaChart, Area, BarChart, Bar, ComposedChart,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import {
  Search, Activity, RefreshCw, ArrowUpRight, ArrowDownRight,
  Newspaper, Droplets, Zap, ShieldAlert, BarChart2, Eye,
  Layers, Star, AlertCircle, TrendingUp, TrendingDown,
  Target, DollarSign, Percent, ChevronRight, X
} from 'lucide-react';
import {
  TickerTape, Sparkline, CircularGauge, ActionBadge, StatCard,
  LoadingSkeleton, CandleBar, PriceTooltip, OHLCTooltip, VolTooltip, MacdTooltip
} from './components.jsx';
import LoginPage   from './LoginPage.jsx';
import ProfilePage from './ProfilePage.jsx';
import AboutPage   from './AboutPage.jsx';

const API = 'http://localhost:8000';
const TABS = ['Overview', 'Charts', 'Intel', 'Pro'];

/* ── RSI Gauge ─────────────────────────────────────────── */
function RsiGauge({ value }) {
  const zones = [
    { label: 'Oversold', color: '#F43F5E', min: 0, max: 30 },
    { label: 'Neutral', color: '#F59E0B', min: 30, max: 70 },
    { label: 'Overbought', color: '#10B981', min: 70, max: 100 },
  ];
  const zone = zones.find(z => value >= z.min && value <= z.max) || zones[1];
  const pct = Math.min(value, 100);
  return (
    <div>
      <div className="flex justify-between text-xs text-slate-500 mb-2">
        <span>RSI (14)</span>
        <span className="font-bold font-mono" style={{ color: zone.color }}>{value}</span>
      </div>
      <div className="h-3 rounded-full overflow-hidden relative" style={{ background: 'rgba(15,31,56,0.8)' }}>
        <div className="absolute inset-y-0 left-0 rounded-full transition-all duration-1000"
          style={{ width: `${pct}%`, background: `linear-gradient(90deg, #3B82F6, ${zone.color})` }} />
        <div className="absolute inset-y-0 w-px bg-white/20" style={{ left: '30%' }} />
        <div className="absolute inset-y-0 w-px bg-white/20" style={{ left: '70%' }} />
      </div>
      <div className="flex justify-between text-xs mt-1" style={{ color: zone.color }}>
        <span>0</span><span className="font-semibold">{zone.label}</span><span>100</span>
      </div>
    </div>
  );
}

/* ── Main App ──────────────────────────────────────────── */
export default function App() {
  // ── Page & Auth state ──
  const [page, setPage]               = useState('login');
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin  = (user) => { setCurrentUser(user); setPage('dashboard'); };
  const handleLogout = ()     => { setCurrentUser(null); setPage('login'); };

  // ── Stock state ──
  const [search, setSearch] = useState('RELIANCE.NS');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('Overview');
  const [tape, setTape] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showSug, setShowSug] = useState(false);
  const sugRef = useRef(null);

  const fetchData = useCallback(async (sym) => {
    if (!sym) return;
    setLoading(true); setError(null); setData(null);
    try {
      const r = await fetch(`${API}/api/stock/${sym.trim().toUpperCase()}`);
      if (!r.ok) throw new Error((await r.json()).detail || 'Not found');
      setData(await r.json());
      setActiveTab('Overview');
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, []);

  const fetchTape = useCallback(async () => {
    try {
      const r = await fetch(`${API}/api/ticker-tape`);
      if (r.ok) setTape(await r.json());
    } catch { }
  }, []);

  useEffect(() => { fetchTape(); fetchData('RELIANCE.NS'); }, []);

  const navigate = (dest, ticker) => {
    setPage(dest);
    if (ticker) { setSearch(ticker); fetchData(ticker); }
  };

  const handleSearch = (e) => { e.preventDefault(); setShowSug(false); fetchData(search); };

  const handleInputChange = async (v) => {
    setSearch(v.toUpperCase());
    if (v.length >= 1) {
      try {
        const r = await fetch(`${API}/api/search?q=${v}`);
        if (r.ok) { setSuggestions(await r.json()); setShowSug(true); }
      } catch { }
    } else { setShowSug(false); }
  };

  const pickSuggestion = (t) => { setSearch(t); setShowSug(false); fetchData(t); };

  useEffect(() => {
    const fn = (e) => { if (sugRef.current && !sugRef.current.contains(e.target)) setShowSug(false); };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  const isUp = (data?.change ?? 0) >= 0;
  const priceColor = isUp ? '#10B981' : '#F43F5E';
  const priceHistory = data?.ohlcv?.map(d => ({ date: d.date, price: d.close, sma20: d.sma20 })) ?? [];
  const volData = data?.ohlcv?.map(d => ({ date: d.date, volume: d.volume, up: d.close >= d.open })) ?? [];
  const macdData = (data?.indicators?.macd_history ?? []).map((v, i) => ({ i: i + 1, v }));

  /* ── Render login page standalone ── */
  if (page === 'login') return <LoginPage onLogin={handleLogin} />;

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)', fontFamily: "'Inter', sans-serif" }}>
      <div className="bg-orb bg-orb-1" /><div className="bg-orb bg-orb-2" /><div className="bg-orb bg-orb-3" />
      <div className="grid-bg fixed inset-0 pointer-events-none z-0" />

      <div className="page-content">
        {tape.length > 0 && <TickerTape items={tape} />}

        {/* ── Header ── */}
        <header className="sticky top-0 z-50 glass-strong border-b" style={{ borderColor: 'rgba(30,58,100,0.4)' }}>
          <div className="max-w-screen-xl mx-auto px-4 md:px-8 h-[62px] flex items-center gap-4">
            <button onClick={() => navigate('dashboard')} className="flex items-center gap-3 shrink-0 hover:opacity-80 transition-opacity">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center animate-pulse-emerald" style={{ background: 'linear-gradient(135deg,#10B981,#059669)' }}>
                <Activity size={18} className="text-white" />
              </div>
              <span className="text-xl font-black tracking-tight">Stock<span className="gradient-text">ivio</span></span>
              <span className="hidden md:inline badge badge-emerald text-[10px]"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />LIVE</span>
            </button>

            <form onSubmit={handleSearch} className="relative flex-1 max-w-lg" ref={sugRef}>
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
              <input type="text" value={search} onChange={e => handleInputChange(e.target.value)}
                onFocus={() => { suggestions.length && setShowSug(true); if (page !== 'dashboard') navigate('dashboard'); }}
                placeholder="Search ticker… RELIANCE.NS, TCS.NS, INFY.NS"
                className="w-full rounded-xl py-2.5 pl-10 pr-16 text-sm text-slate-100 placeholder-slate-600 outline-none transition-all"
                style={{ background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(30,58,100,0.5)' }} />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold px-3 py-1.5 rounded-lg" style={{ background: 'linear-gradient(135deg,#10B981,#059669)', color: '#fff' }}>GO</button>
              {showSug && suggestions.length > 0 && (
                <div className="absolute top-full mt-2 w-full rounded-xl overflow-hidden z-50 shadow-2xl glass-strong" style={{ border: '1px solid rgba(59,130,246,0.2)' }}>
                  {suggestions.map(s => (
                    <button key={s.ticker} type="button" onClick={() => { pickSuggestion(s.ticker); navigate('dashboard'); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-white/5 transition-colors">
                      <span className="font-mono font-bold text-emerald-400 text-sm w-20 shrink-0">{s.ticker}</span>
                      <span className="text-slate-400 text-xs truncate">{s.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </form>

            <nav className="hidden md:flex items-center gap-1">
              <button onClick={() => navigate('dashboard')} className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${page === 'dashboard' ? 'text-emerald-400 bg-emerald-400/10' : 'text-slate-500 hover:text-slate-300'}`}>Dashboard</button>
              <button onClick={() => navigate('about')} className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${page === 'about' ? 'text-blue-400 bg-blue-400/10' : 'text-slate-500 hover:text-slate-300'}`}>About</button>
            </nav>

            <button onClick={() => fetchData(data?.ticker ?? 'RELIANCE.NS')} disabled={loading}
              className="p-2 rounded-lg transition-all text-slate-500 hover:text-emerald-400" style={{ border: '1px solid rgba(30,58,100,0.5)' }}>
              <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
            </button>
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold shrink-0" style={{ background: 'rgba(255,153,51,0.1)', border: '1px solid rgba(255,153,51,0.3)', color: '#FF9933' }}>
              <span style={{ fontSize: 14 }}>🇮🇳</span> NSE · BSE
            </div>
            {currentUser && (
              <button onClick={() => navigate(page === 'profile' ? 'dashboard' : 'profile')}
                className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm text-white transition-all hover:scale-105"
                style={{ background: page === 'profile' ? 'linear-gradient(135deg,#059669,#10B981)' : 'linear-gradient(135deg,#1e3a5f,#2d5a9e)', boxShadow: page === 'profile' ? '0 0 16px rgba(16,185,129,0.4)' : 'none' }}
                title={currentUser.name}>
                {currentUser.name.slice(0,2).toUpperCase()}
              </button>
            )}
          </div>
        </header>

        {/* ── Page routing ── */}
        {page === 'about' && <AboutPage onNavigate={navigate} />}
        {page === 'profile' && <ProfilePage user={currentUser} onLogout={handleLogout} onNavigate={navigate} />}
        {page === 'dashboard' && (
        <main className="max-w-screen-xl mx-auto px-4 md:px-8 py-7 space-y-6">

          {/* Error */}
          {error && (
            <div className="glass rounded-2xl p-8 text-center animate-fade-up glow-rose">
              <ShieldAlert size={36} className="mx-auto mb-3 text-rose-400" />
              <p className="text-rose-400 font-semibold text-lg">{error}</p>
              <p className="text-slate-500 text-sm mt-1">Try: RELIANCE.NS · TCS.NS · HDFCBANK.NS · INFY.NS · SBIN.NS</p>
            </div>
          )}

          {loading && <LoadingSkeleton />}

          {!loading && !error && data && (
            <div className="animate-fade-up space-y-5">

              {/* ── Hero ── */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h1 className="text-2xl md:text-3xl font-black text-white">{data.company_name}</h1>
                    <span className="badge badge-blue font-mono">{data.ticker}</span>
                    <span className="badge badge-purple">{data.sector}</span>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-4">
                    <span className="text-4xl md:text-5xl font-black font-mono text-white">₹{data.price.toLocaleString()}</span>
                    <span className={`flex items-center gap-1 text-xl font-bold ${isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {isUp ? <ArrowUpRight size={22} /> : <ArrowDownRight size={22} />}
                      {Math.abs(data.change).toFixed(2)}%
                    </span>
                    <ActionBadge action={data.verdict?.action ?? 'HOLD'} confidence={data.verdict?.confidence ?? 72} />
                  </div>
                </div>
                <div className="text-xs text-slate-500">
                  Prev close: <span className="text-slate-300 font-mono">₹{data.prev_close}</span>
                  <span className="mx-2">·</span>
                  Industry: <span className="text-slate-300">{data.industry}</span>
                </div>
              </div>

              {/* ── Key Stats ── */}
              <div className="glass rounded-2xl overflow-x-auto">
                <div className="flex min-w-max">
                  <StatCard label="Mkt Cap" value={data.stats?.market_cap} icon={DollarSign} />
                  <StatCard label="P/E" value={data.stats?.pe_ratio} icon={Percent} />
                  <StatCard label="EPS" value={data.stats?.eps} icon={TrendingUp} />
                  <StatCard label="52W High" value={data.stats?.week52_high ? `₹${data.stats.week52_high}` : 'N/A'} icon={ArrowUpRight} color="#10B981" />
                  <StatCard label="52W Low" value={data.stats?.week52_low ? `₹${data.stats.week52_low}` : 'N/A'} icon={ArrowDownRight} color="#F43F5E" />
                  <StatCard label="Avg Vol" value={data.stats?.avg_volume} icon={Layers} />
                  <StatCard label="Beta" value={data.stats?.beta} icon={Activity} />
                  <StatCard label="Dividend" value={data.stats?.dividend_yield} icon={Percent} color="#A855F7" />
                  <StatCard label="Target" value={data.stats?.target_price} icon={Target} color="#F59E0B" />
                </div>
              </div>

              {/* ── Tabs ── */}
              <div className="flex gap-1 p-1 rounded-xl w-fit" style={{ background: 'rgba(10,22,40,0.6)', border: '1px solid rgba(30,58,100,0.4)' }}>
                {TABS.map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                    className={`px-5 py-2 rounded-lg text-sm font-semibold border transition-all duration-200 ${activeTab === tab ? 'tab-active' : 'tab-inactive'}`}>
                    {tab}
                  </button>
                ))}
              </div>

              {/* ════════ TAB: OVERVIEW ════════ */}
              {activeTab === 'Overview' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">

                  {/* AI Verdict Banner */}
                  <section className="col-span-12 glass rounded-2xl p-6 relative overflow-hidden" style={isUp ? {} : {}}>
                    <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full pointer-events-none"
                      style={{ background: `radial-gradient(circle, ${priceColor}18 0%, transparent 70%)`, filter: 'blur(40px)' }} />
                    <div className="relative">
                      <div className="flex items-center gap-2 mb-3">
                        <Zap size={14} className="text-emerald-400" />
                        <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Stockivio AI Verdict</span>
                        <ActionBadge action={data.verdict.action} confidence={data.verdict.confidence} />
                      </div>
                      <p className="text-slate-200 text-base leading-relaxed mb-4 max-w-4xl">{data.verdict.summary}</p>
                      <div className="flex items-start gap-2 rounded-xl px-4 py-3 max-w-2xl" style={{ background: 'rgba(244,63,94,0.06)', border: '1px solid rgba(244,63,94,0.2)' }}>
                        <ShieldAlert size={14} className="text-rose-400 mt-0.5 shrink-0" />
                        <p className="text-xs text-slate-400 leading-relaxed"><span className="text-rose-400 font-semibold">Risk: </span>{data.verdict.risk_factor}</p>
                      </div>
                    </div>
                  </section>

                  {/* Live Pulse */}
                  <section className="col-span-12 md:col-span-4 glass glass-hover rounded-2xl p-5 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Live Pulse</p>
                        <p className="text-3xl font-black font-mono text-white">₹{data.price.toLocaleString()}</p>
                        <span className={`inline-flex items-center gap-1 mt-1 text-sm font-bold px-3 py-1 rounded-lg ${isUp ? 'text-emerald-400' : 'text-rose-400'}`}
                          style={{ background: isUp ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)' }}>
                          {isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />} {Math.abs(data.change).toFixed(2)}%
                        </span>
                      </div>
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center animate-pulse-emerald"
                        style={{ background: isUp ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)' }}>
                        <Activity size={20} style={{ color: priceColor }} />
                      </div>
                    </div>
                    <div className="mt-auto pt-4" style={{ borderTop: '1px solid rgba(30,58,100,0.4)' }}>
                      <Sparkline data={data.sparkline} color={priceColor} />
                      <p className="text-xs text-slate-600 mt-1 text-right">5-day intraday</p>
                    </div>
                  </section>

                  {/* Market Mood */}
                  <section className="col-span-12 md:col-span-4 glass glass-hover rounded-2xl p-5 flex flex-col items-center justify-center gap-4">
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold self-start">Market Mood</p>
                    <CircularGauge value={data.sentiment} />
                    <RsiGauge value={data.indicators?.rsi ?? 50} />
                  </section>

                  {/* Whale Tracker */}
                  <section className="col-span-12 md:col-span-4 glass glass-hover rounded-2xl p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <Droplets size={14} className="text-blue-400" />
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Whale Tracker</p>
                    </div>
                    <div className="space-y-1">
                      {data.whale_trades.map((t, i) => (
                        <div key={t.id} className={`flex items-center justify-between px-3 py-2.5 rounded-xl transition-all animate-fade-up stagger-${Math.min(i + 1, 6)}`}
                          style={{ opacity: 0, animationFillMode: 'forwards' }}>
                          <div className="flex items-center gap-2.5">
                            <span className="w-2 h-2 rounded-full" style={{ background: t.type === 'BUY' ? '#10B981' : '#F43F5E' }} />
                            <span className="text-sm text-slate-300 font-medium">{t.entity}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                            <span className="text-slate-500 font-mono">{t.value}</span>
                            <span className="badge" style={t.type === 'BUY'
                              ? { background: 'rgba(16,185,129,0.12)', color: '#34D399', borderColor: 'rgba(16,185,129,0.3)', padding: '2px 8px' }
                              : { background: 'rgba(244,63,94,0.12)', color: '#FB7185', borderColor: 'rgba(244,63,94,0.3)', padding: '2px 8px' }}>
                              {t.type}
                            </span>
                            <span className="text-slate-600 font-mono w-10 text-right">{t.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {/* ════════ TAB: CHARTS ════════ */}
              {activeTab === 'Charts' && (
                <div className="space-y-5">

                  {/* Price History */}
                  <section className="glass rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <h3 className="text-sm font-bold text-white flex items-center gap-2">
                          <BarChart2 size={14} className="text-emerald-400" /> Price History (60d)
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">Daily closing · SMA20 overlay</p>
                      </div>
                      <span className={`text-sm font-bold ${isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {isUp ? '+' : ''}{data.change.toFixed(2)}%
                      </span>
                    </div>
                    <ResponsiveContainer width="100%" height={260}>
                      <AreaChart data={priceHistory} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                        <defs>
                          <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={priceColor} stopOpacity={0.25} />
                            <stop offset="95%" stopColor={priceColor} stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" tick={{ fill: '#475569', fontSize: 11 }} tickLine={false} axisLine={false} interval={6} />
                        <YAxis tick={{ fill: '#475569', fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `₹${v}`} domain={['auto', 'auto']} width={65} />
                        <Tooltip content={<PriceTooltip />} />
                        <Area type="monotone" dataKey="price" stroke={priceColor} strokeWidth={2.5} fill="url(#priceGrad)" dot={false}
                          activeDot={{ r: 5, fill: priceColor, stroke: '#020817', strokeWidth: 2 }} />
                        <Area type="monotone" dataKey="sma20" stroke="#3B82F6" strokeWidth={1.5} strokeDasharray="4 4" fill="none" dot={false} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </section>

                  {/* Volume */}
                  <section className="glass rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-5">
                      <Layers size={14} className="text-blue-400" />
                      <h3 className="text-sm font-bold text-white">Volume (60d)</h3>
                      <span className="text-xs text-slate-500 ml-auto">Shares per day</span>
                    </div>
                    <ResponsiveContainer width="100%" height={180}>
                      <BarChart data={volData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" tick={{ fill: '#475569', fontSize: 11 }} tickLine={false} axisLine={false} interval={6} />
                        <YAxis tick={{ fill: '#475569', fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `${(v / 1e6).toFixed(0)}M`} width={50} />
                        <Tooltip content={<VolTooltip />} />
                        <Bar dataKey="volume" radius={[3, 3, 0, 0]} maxBarSize={12}>
                          {volData.map((d, i) => <Cell key={i} fill={d.up ? 'rgba(16,185,129,0.7)' : 'rgba(244,63,94,0.7)'} />)}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </section>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Candlestick */}
                    <section className="glass rounded-2xl p-6">
                      <div className="flex items-center justify-between mb-5">
                        <div>
                          <h3 className="text-sm font-bold text-white flex items-center gap-2">
                            <Eye size={14} className="text-purple-400" />Candlestick OHLCV
                          </h3>
                          <p className="text-xs text-slate-500 mt-0.5">Open · High · Low · Close</p>
                        </div>
                        <div className="flex gap-3 text-xs">
                          <span className="flex items-center gap-1 text-emerald-400"><span className="w-2.5 h-2.5 rounded bg-emerald-500 inline-block" />Bull</span>
                          <span className="flex items-center gap-1 text-rose-400"><span className="w-2.5 h-2.5 rounded bg-rose-500 inline-block" />Bear</span>
                        </div>
                      </div>
                      <ResponsiveContainer width="100%" height={260}>
                        <ComposedChart data={data.ohlcv} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="date" tick={{ fill: '#475569', fontSize: 11 }} tickLine={false} axisLine={false} interval={6} />
                          <YAxis tick={{ fill: '#475569', fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `₹${v}`} domain={['auto', 'auto']} width={70} />
                          <Tooltip content={<OHLCTooltip />} />
                          <Bar dataKey="high" shape={<CandleBar />} isAnimationActive={true} maxBarSize={12} />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </section>

                    {/* MACD */}
                    <section className="glass rounded-2xl p-6">
                      <div className="flex items-center gap-2 mb-1">
                        <Activity size={14} className="text-amber-400" />
                        <h3 className="text-sm font-bold text-white">MACD Histogram</h3>
                      </div>
                      <div className="flex gap-4 text-xs text-slate-500 mb-5">
                        <span>MACD: <span className="font-mono text-amber-400">{data.indicators?.macd}</span></span>
                        <span>Signal: <span className="font-mono text-blue-400">{data.indicators?.signal}</span></span>
                      </div>
                      <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={macdData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="i" tick={{ fill: '#475569', fontSize: 10 }} tickLine={false} axisLine={false} interval={4} />
                          <YAxis tick={{ fill: '#475569', fontSize: 10 }} tickLine={false} axisLine={false} width={40} />
                          <Tooltip content={<MacdTooltip />} />
                          <Bar dataKey="v" radius={[2, 2, 0, 0]} maxBarSize={10}>
                            {macdData.map((d, i) => <Cell key={i} fill={d.v >= 0 ? 'rgba(16,185,129,0.8)' : 'rgba(244,63,94,0.8)'} />)}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                      <RsiGauge value={data.indicators?.rsi ?? 50} />
                    </section>
                  </div>
                </div>
              )}

              {/* ════════ TAB: INTEL ════════ */}
              {activeTab === 'Intel' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">

                  {/* AI Card */}
                  <section className="col-span-12 md:col-span-5 glass rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute -top-14 -left-14 w-48 h-48 rounded-full pointer-events-none"
                      style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)', filter: 'blur(30px)' }} />
                    <div className="relative space-y-4">
                      <div className="flex items-center gap-2">
                        <Zap size={14} className="text-emerald-400" />
                        <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">AI Intelligence</span>
                      </div>
                      <ActionBadge action={data.verdict.action} confidence={data.verdict.confidence} />
                      <p className="text-slate-300 text-sm leading-relaxed">{data.verdict.summary}</p>
                      <div className="rounded-xl p-4 space-y-1" style={{ background: 'rgba(244,63,94,0.05)', border: '1px solid rgba(244,63,94,0.15)' }}>
                        <div className="flex items-start gap-2">
                          <ShieldAlert size={13} className="text-rose-400 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs font-bold text-rose-400 mb-1">Risk Assessment</p>
                            <p className="text-xs text-slate-400 leading-relaxed">{data.verdict.risk_factor}</p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-slate-500 mb-2">
                          <span>AI Confidence</span>
                          <span className="text-white font-bold">{data.verdict.confidence}%</span>
                        </div>
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${data.verdict.confidence}%`, background: 'linear-gradient(90deg,#059669,#10B981)' }} />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3 pt-2">
                        {[
                          { label: 'RSI', val: data.indicators?.rsi, color: data.indicators?.rsi > 70 ? '#F43F5E' : data.indicators?.rsi < 30 ? '#10B981' : '#F59E0B' },
                          { label: 'SMA20', val: data.indicators?.sma20 ? `₹${data.indicators.sma20}` : 'N/A', color: '#60A5FA' },
                          { label: 'SMA50', val: data.indicators?.sma50 ? `₹${data.indicators.sma50}` : 'N/A', color: '#A855F7' },
                        ].map(({ label, val, color }) => (
                          <div key={label} className="rounded-xl p-3 text-center" style={{ background: 'rgba(10,22,40,0.6)', border: '1px solid rgba(30,58,100,0.4)' }}>
                            <p className="text-xs text-slate-500 mb-1">{label}</p>
                            <p className="text-sm font-bold font-mono" style={{ color }}>{val}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* News Feed */}
                  <section className="col-span-12 md:col-span-7 glass rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-5">
                      <Newspaper size={14} className="text-slate-400" />
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Latest Intel</span>
                    </div>
                    <div className="space-y-3">
                      {data.news.map((a, i) => (
                        <a key={i} href={a.url} target="_blank" rel="noreferrer"
                          className="block group rounded-xl p-4 transition-all"
                          style={{ border: '1px solid rgba(30,58,100,0.4)', background: 'rgba(10,22,40,0.4)' }}>
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1">
                              <h4 className="text-sm text-slate-200 font-semibold group-hover:text-emerald-400 transition-colors line-clamp-2 leading-snug mb-1.5">{a.title}</h4>
                              {a.description && <p className="text-xs text-slate-500 line-clamp-1">{a.description}</p>}
                            </div>
                            <ChevronRight size={14} className="text-slate-600 group-hover:text-emerald-400 transition-colors shrink-0 mt-0.5" />
                          </div>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="badge badge-blue text-[10px]">{a.source}</span>
                            {a.published && <span className="text-xs text-slate-600">{a.published}</span>}
                          </div>
                        </a>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {/* ════════ TAB: PRO ════════ */}
              {activeTab === 'Pro' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">

                  {/* Sector Comparison */}
                  <section className="col-span-12 md:col-span-7 glass rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-6">
                      <BarChart2 size={14} className="text-purple-400" />
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sector Comparison</span>
                    </div>
                    <div className="space-y-5">
                      {data.sector_comparison.map((peer, i) => {
                        const pos = peer.change >= 0;
                        const maxA = Math.max(...data.sector_comparison.map(p => Math.abs(p.change)));
                        const pct = Math.min((Math.abs(peer.change) / (maxA || 1)) * 100, 100);
                        return (
                          <div key={i}>
                            <div className="flex justify-between items-center mb-2">
                              <span className={`text-sm font-bold flex items-center gap-1.5 ${peer.name === data.ticker ? 'text-white' : 'text-slate-400'}`}>
                                {peer.name === data.ticker && <Star size={11} className="text-emerald-400" />}
                                {peer.name}
                              </span>
                              <span className={`text-sm font-bold font-mono ${pos ? 'text-emerald-400' : 'text-rose-400'}`}>
                                {peer.change > 0 ? '+' : ''}{peer.change.toFixed(2)}%
                              </span>
                            </div>
                            <div className="progress-bar">
                              <div className="progress-fill animate-progress"
                                style={{ width: `${pct}%`, background: pos ? 'linear-gradient(90deg,#059669,#34D399)' : 'linear-gradient(90deg,#be123c,#FB7185)' }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <p className="text-xs text-slate-600 mt-5">Daily % change vs sector peers</p>
                  </section>

                  {/* Hype vs Reality */}
                  <section className="col-span-12 md:col-span-5 glass rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-6">
                      <Zap size={14} className="text-amber-400" />
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Hype vs Reality</span>
                    </div>
                    <div className="space-y-5">
                      {[
                        { label: 'Social Mentions', val: data.hype.mentions.toLocaleString(), pct: Math.min((data.hype.mentions / 50000) * 100, 100), color: '#3B82F6' },
                        { label: 'Trading Volume', val: `${(data.hype.volume / 1e6).toFixed(1)}M`, pct: Math.min((data.hype.volume / 50000000) * 100, 100), color: '#10B981' },
                      ].map(({ label, val, pct, color }) => (
                        <div key={label}>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-slate-400">{label}</span>
                            <span className="text-white font-bold font-mono">{val}</span>
                          </div>
                          <div className="progress-bar">
                            <div className="progress-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg,${color}99,${color})` }} />
                          </div>
                        </div>
                      ))}
                      <div className="pt-3" style={{ borderTop: '1px solid rgba(30,58,100,0.4)' }}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-400">Hype/Volume Ratio</span>
                          <span className={`font-bold font-mono ${data.hype.is_bubble ? 'text-orange-400' : 'text-emerald-400'}`}>
                            {(data.hype.mentions / (data.hype.volume / 1000)).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-5 rounded-xl p-4"
                      style={data.hype.is_bubble
                        ? { background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.25)' }
                        : { background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)' }}>
                      <div className="flex items-start gap-2">
                        {data.hype.is_bubble
                          ? <AlertCircle size={14} className="text-orange-400 mt-0.5 shrink-0" />
                          : <Activity size={14} className="text-emerald-400 mt-0.5 shrink-0" />}
                        <div>
                          <p className={`text-xs font-bold mb-1 ${data.hype.is_bubble ? 'text-orange-400' : 'text-emerald-400'}`}>
                            {data.hype.is_bubble ? 'Hype Bubble Detected' : 'Healthy Signal'}
                          </p>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            {data.hype.is_bubble
                              ? 'Social mentions are disproportionately high vs actual volume. Exercise caution.'
                              : 'Social interest aligns with actual volume. Trending organically.'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Whale Activity Grid */}
                  <section className="col-span-12 glass rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-5">
                      <Droplets size={14} className="text-blue-400" />
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Whale Activity Detail</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                      {data.whale_trades.map(t => (
                        <div key={t.id} className="rounded-xl p-4"
                          style={t.type === 'BUY'
                            ? { background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.2)' }
                            : { background: 'rgba(244,63,94,0.05)', border: '1px solid rgba(244,63,94,0.2)' }}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="badge" style={{
                              padding: '2px 8px', fontSize: 10,
                              ...(t.type === 'BUY'
                                ? { background: 'rgba(16,185,129,0.2)', color: '#34D399', borderColor: 'rgba(16,185,129,0.3)' }
                                : { background: 'rgba(244,63,94,0.2)', color: '#FB7185', borderColor: 'rgba(244,63,94,0.3)' })
                            }}>
                              {t.type}
                            </span>
                            <span className="text-xs text-slate-600 font-mono">{t.time}</span>
                          </div>
                          <p className="text-sm font-semibold text-slate-200 mb-1 truncate">{t.entity}</p>
                          <p className="text-xs text-slate-500">{t.shares} shares</p>
                          <p className="text-sm font-bold text-white mt-1">{t.value}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}
            </div>
          )}
        </main>
        )}

        <footer className="mt-12 py-6 text-center" style={{ borderTop: '1px solid rgba(30,58,100,0.35)' }}>
          <div className="flex items-center justify-center gap-2 mb-2">
            <span style={{ fontSize: 16 }}>🇮🇳</span>
            <span className="text-xs font-bold" style={{ color: '#FF9933' }}>Made for India</span>
            <span className="text-slate-700">·</span>
            <span className="text-xs text-slate-600">NSE &amp; BSE Markets</span>
            <span className="text-slate-700">·</span>
            <span className="text-xs text-slate-600">INR (₹)</span>
          </div>
          <p className="text-xs text-slate-600">
            <span className="gradient-text font-bold">Stockivio</span> — High-Speed Stock Intelligence
            &nbsp;·&nbsp; Data via Yahoo Finance &nbsp;·&nbsp; Not financial advice.
          </p>
        </footer>
      </div>
    </div>
  );
}
