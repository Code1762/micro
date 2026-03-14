import React, { useState, useEffect, useRef } from 'react';
import {
  Activity, Mail, Lock, User, Eye, EyeOff, ArrowRight,
  Zap, Shield, TrendingUp, BarChart2, Newspaper, Droplets,
  CheckCircle, ChevronRight
} from 'lucide-react';

/* ── Story chapters shown after pressing login ── */
const CHAPTERS = [
  {
    id: 0,
    emoji: '🇮🇳',
    headline: 'Welcome to Stockivio',
    sub: 'India\'s smartest stock intelligence platform.',
    accent: '#10B981',
    icon: Activity,
    bg: 'radial-gradient(ellipse at center, rgba(16,185,129,0.15) 0%, transparent 65%)',
  },
  {
    id: 1,
    emoji: '📈',
    headline: 'Real-time NSE & BSE data',
    sub: 'Live prices, candlestick charts, volume, MACD and RSI — all in one view.',
    accent: '#3B82F6',
    icon: BarChart2,
    bg: 'radial-gradient(ellipse at center, rgba(59,130,246,0.15) 0%, transparent 65%)',
  },
  {
    id: 2,
    emoji: '🤖',
    headline: 'AI Verdict Engine',
    sub: 'GPT-powered BUY · SELL · HOLD signals with confidence scores for every stock.',
    accent: '#F59E0B',
    icon: Zap,
    bg: 'radial-gradient(ellipse at center, rgba(245,158,11,0.15) 0%, transparent 65%)',
  },
  {
    id: 3,
    emoji: '🐳',
    headline: 'Track the Whales',
    sub: 'Follow LIC, HDFC MF, SBI MF and top institutional investors in real time.',
    accent: '#A855F7',
    icon: Droplets,
    bg: 'radial-gradient(ellipse at center, rgba(168,85,247,0.15) 0%, transparent 65%)',
  },
  {
    id: 4,
    emoji: '📰',
    headline: 'Market Intel Feed',
    sub: 'Curated headlines from ET Markets, Bloomberg & Reuters — filtered for your portfolio.',
    accent: '#EC4899',
    icon: Newspaper,
    bg: 'radial-gradient(ellipse at center, rgba(236,72,153,0.15) 0%, transparent 65%)',
  },
  {
    id: 5,
    emoji: '🚀',
    headline: 'You\'re all set!',
    sub: 'Your dashboard is ready. Let\'s start trading smarter.',
    accent: '#10B981',
    icon: CheckCircle,
    bg: 'radial-gradient(ellipse at center, rgba(16,185,129,0.2) 0%, transparent 65%)',
    final: true,
  },
];

const CHAPTER_DURATION = 1800; // ms per chapter

/* ── Storytelling overlay ── */
function StoryOverlay({ onComplete }) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [visible, setVisible]       = useState(true);
  const [progress, setProgress]     = useState(0);
  const chapter = CHAPTERS[chapterIdx];
  const timerRef = useRef(null);
  const animRef  = useRef(null);

  // Progress bar animation
  useEffect(() => {
    setProgress(0);
    const start = performance.now();
    const tick = (now) => {
      const pct = Math.min(((now - start) / CHAPTER_DURATION) * 100, 100);
      setProgress(pct);
      if (pct < 100) animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, [chapterIdx]);

  // Auto-advance chapters
  useEffect(() => {
    timerRef.current = setTimeout(() => {
      if (chapterIdx < CHAPTERS.length - 1) {
        setVisible(false);
        setTimeout(() => { setChapterIdx(i => i + 1); setVisible(true); }, 350);
      } else {
        // Final chapter — transition out then call onComplete
        setVisible(false);
        setTimeout(onComplete, 600);
      }
    }, CHAPTER_DURATION);
    return () => clearTimeout(timerRef.current);
  }, [chapterIdx, onComplete]);

  const Icon = chapter.icon;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'var(--color-bg)', fontFamily: "'Inter', sans-serif" }}>
      {/* Animated background glow */}
      <div className="absolute inset-0 transition-all duration-700 pointer-events-none"
        style={{ background: chapter.bg }} />
      <div className="bg-orb bg-orb-1" /><div className="bg-orb bg-orb-2" />
      <div className="grid-bg fixed inset-0 pointer-events-none" />

      {/* Chapter dots / progress bar */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {CHAPTERS.map((c, i) => (
          <div key={c.id} className="relative overflow-hidden rounded-full transition-all duration-300"
            style={{
              width: i === chapterIdx ? 28 : 7,
              height: 7,
              background: i < chapterIdx ? chapter.accent : i === chapterIdx ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.12)',
              transition: 'width 0.3s ease, background 0.4s ease',
            }}>
            {i === chapterIdx && (
              <div className="absolute inset-0 rounded-full origin-left"
                style={{ background: chapter.accent, transform: `scaleX(${progress / 100})`, transition: 'transform 0.05s linear' }} />
            )}
          </div>
        ))}
      </div>

      {/* Skip button */}
      <button onClick={() => { setVisible(false); setTimeout(onComplete, 300); }}
        className="absolute top-7 right-8 text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1 transition-colors z-10">
        Skip <ChevronRight size={13} />
      </button>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg mx-auto select-none"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.97)',
          transition: 'opacity 0.35s ease, transform 0.35s ease',
        }}>

        {/* Chapter number */}
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase mb-8 transition-all duration-500"
          style={{ color: chapter.accent }}>
          {chapter.final ? 'Ready' : `Chapter ${chapterIdx + 1} of ${CHAPTERS.length - 1}`}
        </p>

        {/* Emoji / Icon orb */}
        <div className="relative mb-10">
          <div className="w-32 h-32 rounded-[2.5rem] flex items-center justify-center text-5xl shadow-2xl transition-all duration-500"
            style={{
              background: `linear-gradient(135deg, ${chapter.accent}28, ${chapter.accent}14)`,
              border: `2px solid ${chapter.accent}40`,
              boxShadow: `0 0 60px ${chapter.accent}25, 0 0 120px ${chapter.accent}10`,
            }}>
            {chapter.emoji}
          </div>
          {/* Pulsing ring */}
          <div className="absolute inset-0 rounded-[2.5rem] animate-ping opacity-10"
            style={{ background: chapter.accent }} />
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
          {chapter.id === 0
            ? <><span>Welcome to </span><span style={{ color: chapter.accent }}>Stockivio</span></>
            : chapter.id === CHAPTERS.length - 1
            ? <><span style={{ color: chapter.accent }}>You're</span><span> all set!</span></>
            : chapter.headline
          }
        </h1>

        {/* Subtitle */}
        <p className="text-slate-400 text-lg leading-relaxed max-w-md">{chapter.sub}</p>

        {/* Feature pill — for middle chapters */}
        {!chapter.final && chapterIdx > 0 && (
          <div className="mt-8 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
            style={{ background: `${chapter.accent}18`, border: `1px solid ${chapter.accent}30`, color: chapter.accent }}>
            <Icon size={14} />
            {['', 'Live Charts', 'AI Signals', 'Whale Tracker', 'News Feed', ''][chapterIdx]}
          </div>
        )}

        {/* Final CTA hint */}
        {chapter.final && (
          <div className="mt-10 flex items-center gap-2 text-sm font-bold animate-pulse" style={{ color: chapter.accent }}>
            <Activity size={16} /> Loading your dashboard…
          </div>
        )}
      </div>

      {/* Bottom India badge */}
      <div className="absolute bottom-8 flex items-center gap-2 text-xs text-slate-600">
        <span>🇮🇳</span>
        <span style={{ color: '#FF9933', fontWeight: 700 }}>Made for India</span>
        <span>·</span>
        <span>NSE &amp; BSE · INR (₹)</span>
      </div>
    </div>
  );
}

/* ── Main Login Page ── */
export default function LoginPage({ onLogin }) {
  const [mode, setMode]         = useState('login');
  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw]     = useState(false);
  const [error, setError]       = useState('');
  const [story, setStory]       = useState(false);   // storytelling active?
  const [pendingUser, setPendingUser] = useState(null);

  const startStory = (user) => {
    setPendingUser(user);
    setStory(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    if (mode === 'signup' && !name) { setError('Please enter your name.'); return; }
    const displayName = mode === 'signup' ? name : (email.split('@')[0] || 'Trader');
    startStory({
      name: displayName,
      email,
      avatar: null,
      joinedDate: new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }),
      plan: 'Pro',
    });
  };

  const handleGuest = () => {
    startStory({ name: 'Guest', email: 'guest@stockivio.in', avatar: null, joinedDate: 'March 2026', plan: 'Free' });
  };

  const handleStoryComplete = () => {
    onLogin(pendingUser);
  };

  const features = [
    { icon: TrendingUp, label: 'Real-time NSE & BSE data',  color: '#10B981' },
    { icon: Zap,        label: 'AI-powered stock verdicts', color: '#F59E0B' },
    { icon: Shield,     label: 'Whale activity tracker',   color: '#3B82F6' },
  ];

  return (
    <>
      {/* Storytelling overlay */}
      {story && <StoryOverlay onComplete={handleStoryComplete} />}

      {/* Login form (stays rendered underneath for smooth transition) */}
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
        style={{ background: 'var(--color-bg)', fontFamily: "'Inter', sans-serif",
          opacity: story ? 0 : 1, transition: 'opacity 0.4s ease', pointerEvents: story ? 'none' : 'auto' }}>
        <div className="bg-orb bg-orb-1" /><div className="bg-orb bg-orb-2" /><div className="bg-orb bg-orb-3" />
        <div className="grid-bg fixed inset-0 pointer-events-none z-0" />

        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-10 items-center">

          {/* ── Left: Branding ── */}
          <div className="flex-1 flex flex-col gap-8 animate-fade-up">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center animate-pulse-emerald"
                style={{ background: 'linear-gradient(135deg,#10B981,#059669)' }}>
                <Activity size={22} className="text-white" />
              </div>
              <span className="text-2xl font-black tracking-tight">Stock<span className="gradient-text">ivio</span></span>
              <span className="badge badge-emerald text-[10px]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />LIVE
              </span>
            </div>

            <div>
              <h1 className="text-3xl md:text-4xl font-black text-white leading-tight mb-3">
                India's Smartest<br /><span className="gradient-text">Stock Intelligence</span>
              </h1>
              <p className="text-slate-400 text-base leading-relaxed max-w-sm">
                Real-time NSE &amp; BSE analysis, AI verdicts, whale tracking — all in one premium dashboard.
              </p>
            </div>

            <div className="space-y-4">
              {features.map(({ icon: Icon, label, color }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                    <Icon size={14} style={{ color }} />
                  </div>
                  <span className="text-slate-300 text-sm">{label}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>🇮🇳</span>
              <span style={{ color: '#FF9933', fontWeight: 700 }}>Made for India</span>
              <span className="text-slate-700">·</span>
              <span>NSE &amp; BSE · INR (₹)</span>
            </div>
          </div>

          {/* ── Right: Auth card ── */}
          <div className="w-full max-w-sm animate-slide-right">
            <div className="glass-strong rounded-3xl p-8" style={{ border: '1px solid rgba(59,130,246,0.2)' }}>

              {/* Mode tabs */}
              <div className="flex gap-1 p-1 rounded-xl mb-8"
                style={{ background: 'rgba(10,22,40,0.6)', border: '1px solid rgba(30,58,100,0.4)' }}>
                {['login', 'signup'].map(m => (
                  <button key={m} onClick={() => { setMode(m); setError(''); }}
                    className={`flex-1 py-2 rounded-lg text-sm font-semibold border transition-all duration-200 ${mode === m ? 'tab-active' : 'tab-inactive'}`}>
                    {m === 'login' ? 'Sign In' : 'Sign Up'}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'signup' && (
                  <div className="relative">
                    <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    <input type="text" value={name} onChange={e => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-xl py-3 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-600 outline-none transition-all"
                      style={{ background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(30,58,100,0.5)' }}
                      onFocus={e => e.target.style.borderColor = 'rgba(16,185,129,0.5)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(30,58,100,0.5)'} />
                  </div>
                )}

                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full rounded-xl py-3 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-600 outline-none transition-all"
                    style={{ background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(30,58,100,0.5)' }}
                    onFocus={e => e.target.style.borderColor = 'rgba(16,185,129,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(30,58,100,0.5)'} />
                </div>

                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                  <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full rounded-xl py-3 pl-10 pr-10 text-sm text-slate-100 placeholder-slate-600 outline-none transition-all"
                    style={{ background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(30,58,100,0.5)' }}
                    onFocus={e => e.target.style.borderColor = 'rgba(16,185,129,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(30,58,100,0.5)'} />
                  <button type="button" onClick={() => setShowPw(p => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors">
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>

                {error && <p className="text-rose-400 text-xs px-1">{error}</p>}

                {/* THE storytelling button */}
                <button type="submit"
                  className="w-full py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all duration-200 mt-2 hover:scale-[1.02] active:scale-95"
                  style={{
                    background: 'linear-gradient(135deg,#059669,#10B981)',
                    boxShadow: '0 0 30px rgba(16,185,129,0.3)',
                  }}>
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight size={16} />
                </button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px" style={{ background: 'rgba(30,58,100,0.4)' }} />
                <span className="text-slate-600 text-xs">or</span>
                <div className="flex-1 h-px" style={{ background: 'rgba(30,58,100,0.4)' }} />
              </div>

              <button onClick={handleGuest}
                className="w-full py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:text-slate-200 transition-all"
                style={{ border: '1px solid rgba(30,58,100,0.4)', background: 'rgba(10,22,40,0.5)' }}>
                Continue as Guest
              </button>

              {/* Story teaser hint */}
              <p className="text-center text-[11px] text-slate-700 mt-4 flex items-center justify-center gap-1.5">
                <span>✨</span> Press Sign In to discover your story
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
