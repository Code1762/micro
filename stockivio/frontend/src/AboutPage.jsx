import React from 'react';
import { Activity, Zap, Shield, TrendingUp, BarChart2, Newspaper, Droplets, Star, Users, Target, Award, Mail, Globe, Code2, Linkedin, Twitter, Github, Heart } from 'lucide-react';

const TEAM = [
  { name: 'Arjun Mehta',  role: 'Co-founder & CEO',   bio: 'Ex-SEBI analyst with 10+ years in Indian capital markets.', avatar: 'AM', color: '#10B981' },
  { name: 'Priya Sharma', role: 'CTO & Lead Engineer', bio: 'IIT Bombay alumna, built algo-trading systems at Zerodha.',  avatar: 'PS', color: '#3B82F6' },
  { name: 'Rohan Kapoor', role: 'Head of AI/ML',       bio: 'PhD in Quantitative Finance, ex-Citadel ML team.',           avatar: 'RK', color: '#A855F7' },
  { name: 'Sneha Iyer',   role: 'Head of Design',      bio: 'Award-winning fintech UX designer.',                         avatar: 'SI', color: '#F59E0B' },
];

const FEATURES = [
  { icon: Zap,        title: 'AI Verdict Engine',    desc: 'GPT-powered verdicts with confidence scores and actionable BUY/SELL/HOLD signals.',          color: '#F59E0B' },
  { icon: Droplets,   title: 'Whale Tracker',        desc: 'Track institutional activity from LIC, HDFC MF, SBI MF and other Indian fund houses.',       color: '#3B82F6' },
  { icon: BarChart2,  title: 'Technical Indicators', desc: 'Live RSI, MACD, SMA overlays, volume analysis and 60-day candlestick charts.',               color: '#10B981' },
  { icon: Newspaper,  title: 'Market Intel Feed',    desc: 'Curated news from ET Markets, Bloomberg and Reuters filtered by your portfolio.',             color: '#A855F7' },
  { icon: Shield,     title: 'Risk Analysis',        desc: 'Every analysis includes a risk factor breakdown and volatility score.',                       color: '#F43F5E' },
  { icon: TrendingUp, title: 'Sector Comparison',    desc: 'Compare any stock vs Nifty 50, sector peers and benchmark indices in real-time.',            color: '#34D399' },
];

const STATS = [
  { label: 'Indian Stocks Covered', value: '5,000+',    icon: BarChart2  },
  { label: 'Daily Analyses',        value: '50,000+',   icon: TrendingUp },
  { label: 'Active Users',          value: '1,20,000+', icon: Users      },
  { label: 'Accuracy Rate',         value: '91%',       icon: Target     },
];

export default function AboutPage({ onNavigate }) {
  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)', fontFamily: "'Inter', sans-serif" }}>
      <div className="bg-orb bg-orb-1" /><div className="bg-orb bg-orb-2" /><div className="bg-orb bg-orb-3" />
      <div className="grid-bg fixed inset-0 pointer-events-none z-0" />

      <div className="page-content max-w-screen-xl mx-auto px-4 md:px-8 py-12 space-y-20 animate-fade-up">

        {/* Hero */}
        <section className="text-center max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center animate-pulse-emerald"
              style={{ background: 'linear-gradient(135deg,#10B981,#059669)' }}>
              <Activity size={28} className="text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
            About <span className="gradient-text">Stockivio</span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            India's most powerful AI-driven stock intelligence platform. Built by traders, for traders — focused on NSE &amp; BSE markets.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm">
            <span>🇮🇳</span>
            <span style={{ color: '#FF9933', fontWeight: 700 }}>Proudly Made in India</span>
            <span className="text-slate-700">·</span>
            <span className="text-slate-500">Headquartered in Mumbai</span>
          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map(({ label, value, icon: Icon }) => (
            <div key={label} className="glass glass-hover rounded-2xl p-6 text-center">
              <Icon size={20} className="text-emerald-400 mx-auto mb-3" />
              <p className="text-3xl font-black text-white font-mono mb-1">{value}</p>
              <p className="text-xs text-slate-500">{label}</p>
            </div>
          ))}
        </section>

        {/* Mission */}
        <section className="glass rounded-3xl p-10 md:p-14 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }} />
          <div className="relative max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Heart size={16} className="text-rose-400" />
              <span className="text-xs font-bold text-rose-400 uppercase tracking-widest">Our Mission</span>
            </div>
            <h2 className="text-3xl font-black text-white mb-5 leading-tight">
              Democratising <span className="gradient-text">financial intelligence</span> for every Indian investor
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-4">
              Retail investors in India have long been at a disadvantage. Institutional players had Bloomberg terminals and teams of analysts — while individual traders navigated markets with gut instinct and lagging data.
            </p>
            <p className="text-slate-400 text-base leading-relaxed">
              Stockivio was founded in 2024 to change that. We bring institutional-grade AI analysis, real-time NSE &amp; BSE data, and whale activity tracking to every Indian — at an accessible price.
            </p>
          </div>
        </section>

        {/* Features */}
        <section>
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">What We Offer</span>
            <h2 className="text-3xl font-black text-white mt-2">Everything to <span className="gradient-text">trade smarter</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="glass glass-hover rounded-2xl p-6 flex flex-col gap-4">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                  <Icon size={18} style={{ color }} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-2">{title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section>
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">The Team</span>
            <h2 className="text-3xl font-black text-white mt-2">Built by <span className="gradient-text">market veterans</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAM.map(({ name, role, bio, avatar, color }) => (
              <div key={name} className="glass glass-hover rounded-2xl p-6 flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-black text-white"
                  style={{ background: `linear-gradient(135deg, ${color}cc, ${color})`, boxShadow: `0 0 20px ${color}40` }}>
                  {avatar}
                </div>
                <div>
                  <p className="text-base font-bold text-white">{name}</p>
                  <p className="text-xs font-semibold mb-2" style={{ color }}>{role}</p>
                  <p className="text-xs text-slate-500 leading-relaxed">{bio}</p>
                </div>
                <div className="flex items-center gap-3 mt-auto">
                  <Linkedin size={14} className="text-slate-600 hover:text-blue-400 cursor-pointer transition-colors" />
                  <Twitter size={14} className="text-slate-600 hover:text-sky-400 cursor-pointer transition-colors" />
                  <Github size={14} className="text-slate-600 hover:text-slate-300 cursor-pointer transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="glass rounded-3xl p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at center, rgba(16,185,129,0.05) 0%, transparent 70%)' }} />
          <div className="relative">
            <Award size={32} className="text-amber-400 mx-auto mb-4" />
            <h2 className="text-3xl font-black text-white mb-3">Start trading smarter today</h2>
            <p className="text-slate-400 mb-8 max-w-lg mx-auto leading-relaxed">
              Join over 1,20,000 Indian investors who trust Stockivio for real-time NSE &amp; BSE insights.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button onClick={() => onNavigate('dashboard')}
                className="px-8 py-3 rounded-2xl text-sm font-bold text-white flex items-center gap-2 transition-all"
                style={{ background: 'linear-gradient(135deg,#059669,#10B981)', boxShadow: '0 0 30px rgba(16,185,129,0.3)' }}>
                <Activity size={16} /> Launch Dashboard
              </button>
              <a href="mailto:support@stockivio.in"
                className="px-8 py-3 rounded-2xl text-sm font-semibold text-slate-300 flex items-center gap-2 hover:text-white transition-all"
                style={{ border: '1px solid rgba(30,58,100,0.5)', background: 'rgba(10,22,40,0.5)' }}>
                <Mail size={16} /> Contact Us
              </a>
            </div>
            <div className="flex items-center justify-center gap-4 mt-8 text-xs text-slate-600">
              <span className="flex items-center gap-1.5"><Globe size={12} /> stockivio.in</span>
              <span>·</span>
              <span className="flex items-center gap-1.5"><Mail size={12} /> support@stockivio.in</span>
              <span>·</span>
              <span className="flex items-center gap-1.5"><Code2 size={12} /> v2.0.0</span>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
