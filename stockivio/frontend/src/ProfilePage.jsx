import React, { useState } from 'react';
import { User, Mail, Calendar, Shield, Star, TrendingUp, BarChart2, Eye, Bell, LogOut, Edit3, CheckCircle, Bookmark, Award } from 'lucide-react';

const MOCK_WATCHLIST = [
  { ticker: 'RELIANCE.NS', name: 'Reliance Industries', price: '₹1,382.50', change: '+1.24%', up: true  },
  { ticker: 'TCS.NS',      name: 'Tata Consultancy',    price: '₹3,941.00', change: '-0.38%', up: false },
  { ticker: 'HDFCBANK.NS', name: 'HDFC Bank',           price: '₹1,704.20', change: '+0.82%', up: true  },
  { ticker: 'INFY.NS',     name: 'Infosys',             price: '₹1,580.75', change: '+2.11%', up: true  },
  { ticker: 'SBIN.NS',     name: 'SBI',                 price: '₹754.30',  change: '-0.55%', up: false },
];

const MOCK_STATS = [
  { label: 'Stocks Tracked', value: '28',  icon: Eye,         color: '#10B981' },
  { label: 'Alerts Active',  value: '5',   icon: Bell,        color: '#3B82F6' },
  { label: 'Analyses Run',   value: '147', icon: BarChart2,   color: '#A855F7' },
  { label: 'Accuracy Score', value: '91%', icon: CheckCircle, color: '#F59E0B' },
];

export default function ProfilePage({ user, onLogout, onNavigate }) {
  const [editMode, setEditMode]     = useState(false);
  const [displayName, setDisplayName] = useState(user?.name || 'Trader');

  const initials = (user?.name || 'G').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  const isPro    = user?.plan === 'Pro';

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)', fontFamily: "'Inter', sans-serif" }}>
      <div className="bg-orb bg-orb-1" /><div className="bg-orb bg-orb-2" /><div className="bg-orb bg-orb-3" />
      <div className="grid-bg fixed inset-0 pointer-events-none z-0" />

      <div className="page-content max-w-screen-lg mx-auto px-4 md:px-8 py-10 space-y-6 animate-fade-up">

        {/* Profile Hero */}
        <div className="glass rounded-3xl p-8 flex flex-col md:flex-row items-center md:items-start gap-7 relative overflow-hidden">
          <div className="absolute -top-16 -left-16 w-56 h-56 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%)', filter: 'blur(30px)' }} />

          <div className="relative shrink-0">
            <div className="w-24 h-24 rounded-3xl flex items-center justify-center text-3xl font-black text-white animate-pulse-emerald"
              style={{ background: 'linear-gradient(135deg,#059669,#10B981)', boxShadow: '0 0 30px rgba(16,185,129,0.3)' }}>
              {initials}
            </div>
            <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg,#059669,#10B981)' }}>
              <CheckCircle size={14} className="text-white" />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            {editMode ? (
              <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
                <input value={displayName} onChange={e => setDisplayName(e.target.value)}
                  className="rounded-xl px-3 py-1.5 text-xl font-black text-white outline-none"
                  style={{ background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(16,185,129,0.5)' }} />
                <button onClick={() => setEditMode(false)}
                  className="px-4 py-1.5 rounded-xl text-xs font-bold text-white"
                  style={{ background: 'linear-gradient(135deg,#059669,#10B981)' }}>Save</button>
              </div>
            ) : (
              <div className="flex items-center gap-3 mb-2 justify-center md:justify-start">
                <h1 className="text-2xl font-black text-white">{displayName}</h1>
                <button onClick={() => setEditMode(true)} className="text-slate-500 hover:text-emerald-400 transition-colors">
                  <Edit3 size={15} />
                </button>
              </div>
            )}
            <p className="text-slate-500 text-sm mb-4">{user?.email}</p>
            <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start">
              {isPro
                ? <span className="badge badge-amber flex items-center gap-1.5"><Award size={10} />PRO MEMBER</span>
                : <span className="badge badge-blue">FREE PLAN</span>}
              <span className="flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar size={12} /> Joined {user?.joinedDate}
              </span>
              <span className="flex items-center gap-1.5 text-xs" style={{ color: '#FF9933' }}>🇮🇳 NSE · BSE</span>
            </div>
          </div>

          <button onClick={onLogout}
            className="shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-rose-400 hover:text-rose-300 transition-all"
            style={{ border: '1px solid rgba(244,63,94,0.25)', background: 'rgba(244,63,94,0.05)' }}>
            <LogOut size={14} /> Logout
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {MOCK_STATS.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="glass glass-hover rounded-2xl p-5 flex flex-col gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: `${color}18`, border: `1px solid ${color}28` }}>
                <Icon size={16} style={{ color }} />
              </div>
              <div>
                <p className="text-2xl font-black text-white font-mono">{value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Watchlist */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-5">
              <Bookmark size={14} className="text-emerald-400" />
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Watchlist</span>
              <span className="badge badge-emerald text-[10px] ml-auto">{MOCK_WATCHLIST.length} stocks</span>
            </div>
            <div className="space-y-2">
              {MOCK_WATCHLIST.map(s => (
                <button key={s.ticker} onClick={() => onNavigate('dashboard', s.ticker)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-left transition-all hover:bg-white/5 group"
                  style={{ border: '1px solid rgba(30,58,100,0.3)' }}>
                  <div>
                    <p className="text-sm font-bold text-emerald-400 font-mono group-hover:text-emerald-300">{s.ticker}</p>
                    <p className="text-xs text-slate-500">{s.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-white font-mono">{s.price}</p>
                    <p className={`text-xs font-semibold ${s.up ? 'text-emerald-400' : 'text-rose-400'}`}>{s.change}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Account Settings */}
          <div className="glass rounded-2xl p-6 flex flex-col gap-5">
            <div className="flex items-center gap-2 mb-1">
              <Shield size={14} className="text-blue-400" />
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Account Settings</span>
            </div>
            {[
              { icon: Bell,  label: 'Price Alerts',  subtitle: 'Get notified on sharp moves', on: true  },
              { icon: Eye,   label: 'AI Insights',   subtitle: 'Daily stock verdict digest', on: true  },
              { icon: Star,  label: 'Whale Alerts',  subtitle: 'Big fund activity alerts',  on: false },
            ].map(({ icon: Icon, label, subtitle, on }) => (
              <div key={label} className="flex items-center justify-between py-3"
                style={{ borderBottom: '1px solid rgba(30,58,100,0.3)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}>
                    <Icon size={14} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-200">{label}</p>
                    <p className="text-xs text-slate-500">{subtitle}</p>
                  </div>
                </div>
                <div className="relative w-10 h-5 rounded-full cursor-pointer transition-all"
                  style={{ background: on ? 'linear-gradient(135deg,#059669,#10B981)' : 'rgba(30,58,100,0.6)' }}>
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${on ? 'left-5' : 'left-0.5'}`} />
                </div>
              </div>
            ))}
            {!isPro && (
              <div className="mt-2 rounded-xl p-4 text-center"
                style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(168,85,247,0.08))', border: '1px solid rgba(245,158,11,0.25)' }}>
                <p className="text-xs font-bold text-amber-400 mb-1">Upgrade to Pro</p>
                <p className="text-xs text-slate-500 mb-3">Unlock advanced analytics and unlimited alerts.</p>
                <button className="px-6 py-2 rounded-xl text-xs font-bold text-white"
                  style={{ background: 'linear-gradient(135deg,#d97706,#F59E0B)' }}>Upgrade Now</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
