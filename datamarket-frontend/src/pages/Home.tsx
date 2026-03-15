import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, Shield, Zap, BarChart3, Globe, ChevronDown, Database, TrendingUp, Star, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef, useState, useEffect } from 'react';

/* ── Floating ambient orb ── */
const FloatingOrb = ({ color, size, x, y, delay }: any) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{ width: size, height: size, left: x, top: y, background: color, filter: 'blur(90px)', opacity: 0.18 }}
    animate={{ y: [0, -35, 0], x: [0, 18, 0], scale: [1, 1.12, 1] }}
    transition={{ duration: 9 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
  />
);

/* ── Glitch effect on headline ── */
const GlitchText = ({ text, className }: any) => {
  const [g, setG] = useState(false);
  useEffect(() => {
    const t = setInterval(() => { setG(true); setTimeout(() => setG(false), 180); }, 4500);
    return () => clearInterval(t);
  }, []);
  return (
    <span className={`relative inline-block ${className}`}>
      {g && <>
        <span className="absolute inset-0 text-cyan-400 opacity-70" style={{ clipPath: 'inset(28% 0 42% 0)', transform: 'translateX(-4px)' }}>{text}</span>
        <span className="absolute inset-0 text-pink-500 opacity-70" style={{ clipPath: 'inset(62% 0 18% 0)', transform: 'translateX(4px)' }}>{text}</span>
      </>}
      {text}
    </span>
  );
};

/* ── Animated counter ── */
const CountUp = ({ end, suffix = '', prefix = '' }: any) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let s = 0;
        const iv = setInterval(() => {
          s += end / 55;
          if (s >= end) { setCount(end); clearInterval(iv); } else setCount(Math.floor(s));
        }, 18);
      }
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end]);
  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
};

/* ── Magnetic button wrapper ── */
const Magnetic = ({ children, className }: any) => {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.18;
    const y = (e.clientY - r.top - r.height / 2) * 0.18;
    ref.current.style.transform = `translate(${x}px,${y}px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ''; };
  return <div ref={ref} className={`transition-transform duration-300 ${className}`} onMouseMove={move} onMouseLeave={reset}>{children}</div>;
};

/* ── Featured dataset mini-card ── */
const DataCard = ({ title, category, price, index }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.09, duration: 0.55 }}
    whileHover={{ y: -10, scale: 1.02 }}
    className="relative bg-white/[0.03] border border-white/[0.09] rounded-2xl p-6 backdrop-blur-xl overflow-hidden group cursor-pointer"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="flex items-start justify-between mb-4">
      <span className="px-2 py-1 bg-cyan-500/10 text-cyan-400 text-[10px] font-bold uppercase tracking-widest rounded border border-cyan-500/20">{category}</span>
      <span className="text-2xl font-black text-white">${price}</span>
    </div>
    <h3 className="text-white font-bold mb-3 group-hover:text-cyan-400 transition-colors">{title}</h3>
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />)}
        <span className="text-slate-500 text-xs ml-2">4.9</span>
      </div>
      <motion.div whileHover={{ x: 4 }} className="p-2 bg-cyan-600/20 rounded-lg text-cyan-400 group-hover:bg-cyan-600 group-hover:text-white transition-all">
        <ArrowRight className="w-4 h-4" />
      </motion.div>
    </div>
  </motion.div>
);

/* ════════════════════════════════════════ */
const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const heroFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const h = (e: MouseEvent) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', h);
    return () => window.removeEventListener('mousemove', h);
  }, []);

  const featured = [
    { title: 'Global Financial Index 2025', category: 'Finance', price: '1,200' },
    { title: 'Medical Imaging Database v4', category: 'Healthcare', price: '850' },
    { title: 'E-Commerce Behaviour Logs', category: 'AI / ML', price: '299' },
    { title: 'Smart City Sensor Grid', category: 'Logistics', price: '499' },
    { title: 'Social Sentiment Stream', category: 'AI / ML', price: '149' },
    { title: 'Real Estate Atlas 2026', category: 'Real Estate', price: '749' },
  ];

  return (
    <div className="overflow-hidden bg-[#030712]">

      {/* ── Cursor glow ── */}
      <div className="fixed pointer-events-none z-50 w-96 h-96 rounded-full transition-all duration-700 ease-out"
        style={{ left: mouse.x - 192, top: mouse.y - 192, background: 'radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 70%)' }} />

      {/* ══════ HERO ══════ */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">

        {/* Grid overlay */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: `linear-gradient(rgba(6,182,212,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,0.035) 1px,transparent 1px)`, backgroundSize: '64px 64px' }} />
        {/* Scanlines */}
        <div className="absolute inset-0 pointer-events-none opacity-30"
          style={{ background: 'repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.04) 3px,rgba(0,0,0,0.04) 4px)' }} />

        <FloatingOrb color="radial-gradient(circle,#06b6d4,transparent)" size={650} x="8%" y="0%" delay={0} />
        <FloatingOrb color="radial-gradient(circle,#8b5cf6,transparent)" size={500} x="62%" y="8%" delay={2.5} />
        <FloatingOrb color="radial-gradient(circle,#ec4899,transparent)" size={420} x="35%" y="55%" delay={5} />

        <motion.div style={{ y: heroY, opacity: heroFade }} className="relative z-10 text-center px-4 max-w-6xl mx-auto w-full">

          {/* Live badge */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-3 py-2 px-5 rounded-full border border-cyan-500/30 bg-cyan-500/[0.06] backdrop-blur-xl mb-10">
            <motion.span animate={{ scale: [1, 1.6, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-cyan-400 block flex-shrink-0" />
            <span className="text-cyan-400 text-xs font-bold tracking-[0.28em] uppercase">Next-Gen Data Economy · Live</span>
          </motion.div>

          {/* Main headline */}
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15 }}
            className="font-black leading-[0.88] tracking-[-0.04em] mb-8"
            style={{ fontSize: 'clamp(3.2rem,10vw,8.5rem)' }}>
            <span className="text-white block">Monetize Your</span>
            <GlitchText text="Digital Assets"
              className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent" />
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }}
            className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            The world's most advanced secure data marketplace. Buy and sell verified datasets with institutional-grade security and AI-powered quality scoring.
          </motion.p>

          {/* Search bar */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-3xl mx-auto mb-12">
            <motion.div animate={{ boxShadow: focused ? '0 0 60px rgba(6,182,212,0.22),0 0 0 1px rgba(6,182,212,0.45)' : '0 0 0 1px rgba(255,255,255,0.07)' }}
              transition={{ duration: 0.3 }}
              className="relative rounded-2xl bg-white/[0.04] backdrop-blur-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5 pointer-events-none" />
              <div className="relative flex items-center p-2">
                <Search className="w-5 h-5 text-slate-500 ml-4 mr-3 flex-shrink-0" />
                <input type="text" placeholder="Search 500,000+ premium verified datasets..."
                  onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
                  className="flex-1 bg-transparent border-none text-white focus:outline-none text-base placeholder:text-slate-600 py-4" />
                <Link to="/marketplace">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl text-white font-bold text-sm tracking-wider mr-1 flex items-center gap-2 hover:shadow-[0_0_24px_rgba(6,182,212,0.4)] transition-shadow">
                    Search <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </motion.div>

          {/* CTA row */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <Magnetic>
              <Link to="/marketplace" className="px-10 py-5 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:shadow-[0_0_40px_rgba(6,182,212,0.45)] transition-shadow">
                Explore Marketplace <ArrowRight className="w-5 h-5" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link to="/register?role=seller" className="px-10 py-5 bg-white/[0.05] border border-white/[0.1] text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-white/[0.09] hover:border-white/20 transition-all backdrop-blur-xl">
                Become a Seller
              </Link>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-slate-600 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ChevronDown className="w-5 h-5 text-slate-600" />
          </motion.div>
        </motion.div>
      </section>

      {/* ══════ STATS ══════ */}
      <section className="py-20 border-y border-white/[0.05] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/[0.03] via-transparent to-purple-500/[0.03]" />
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Datasets', end: 50000, suffix: '+', prefix: '', icon: <Database className="w-5 h-5 text-cyan-400" /> },
            { label: 'Active Buyers', end: 120000, suffix: '+', prefix: '', icon: <Users className="w-5 h-5 text-blue-400" /> },
            { label: 'Verified Sellers', end: 1200, suffix: '+', prefix: '', icon: <Shield className="w-5 h-5 text-purple-400" /> },
            { label: 'Total Volume', end: 84, suffix: 'M+', prefix: '$', icon: <TrendingUp className="w-5 h-5 text-emerald-400" /> },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="text-center group">
              <div className="inline-flex p-3 bg-white/[0.04] rounded-2xl border border-white/[0.07] mb-4 group-hover:scale-110 transition-transform duration-300">
                {s.icon}
              </div>
              <div className="text-3xl md:text-4xl font-black text-white mb-1">
                <CountUp end={s.end} suffix={s.suffix} prefix={s.prefix} />
              </div>
              <div className="text-slate-500 text-xs uppercase tracking-widest">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════ FEATURES ══════ */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-20">
            <p className="text-cyan-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">Why DataMarket Pro</p>
            <h2 className="font-black text-white tracking-tight leading-[0.9]"
              style={{ fontSize: 'clamp(2.5rem,7vw,5.5rem)' }}>
              Institutional Power,<br />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Simplified.</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Shield className="w-7 h-7 text-cyan-400" />, title: 'Quality Assurance', desc: 'Every dataset undergoes rigorous AI-powered quality scoring before publishing.', glow: 'rgba(6,182,212,0.14)' },
              { icon: <Zap className="w-7 h-7 text-yellow-400" />, title: 'Instant Access', desc: 'Purchase and download immediately. No complex negotiations or legacy delays.', glow: 'rgba(234,179,8,0.14)' },
              { icon: <BarChart3 className="w-7 h-7 text-purple-400" />, title: 'Live Previews', desc: 'Explore data structure and sample rows using our interactive preview engine.', glow: 'rgba(139,92,246,0.14)' },
              { icon: <Globe className="w-7 h-7 text-emerald-400" />, title: 'Global Compliance', desc: 'GDPR, CCPA, and all licensing terms handled automatically at scale.', glow: 'rgba(16,185,129,0.14)' },
            ].map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="relative p-8 rounded-3xl bg-white/[0.03] border border-white/[0.08] overflow-hidden group cursor-default">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                  style={{ background: `radial-gradient(circle at 50% 0%,${f.glow},transparent 70%)` }} />
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="p-3 bg-white/[0.05] rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform">{f.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ FEATURED DATASETS ══════ */}
      <section className="py-32 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/[0.025] to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              <p className="text-cyan-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">Featured Datasets</p>
              <h2 className="font-black text-white tracking-tight" style={{ fontSize: 'clamp(2rem,5vw,4rem)' }}>
                Top Selling<br /><span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Data Assets</span>
              </h2>
            </motion.div>
            <Link to="/marketplace">
              <motion.span whileHover={{ x: 5 }} className="hidden md:flex items-center gap-2 text-cyan-400 font-bold hover:text-cyan-300 transition-colors">
                View All <ArrowRight className="w-5 h-5" />
              </motion.span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((d, i) => <DataCard key={i} {...d} index={i} />)}
          </div>
        </div>
      </section>

      {/* ══════ BOTTOM CTA ══════ */}
      <section className="py-32 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="relative p-16 rounded-[3rem] overflow-hidden text-center"
            style={{ background: 'linear-gradient(135deg,rgba(6,182,212,0.11),rgba(139,92,246,0.11))' }}>
            <div className="absolute inset-0 border border-white/[0.09] rounded-[3rem] pointer-events-none" />
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(circle at 50% 0%,rgba(6,182,212,0.16),transparent 60%)' }} />
            <div className="relative z-10">
              <h2 className="font-black text-white tracking-tight mb-6" style={{ fontSize: 'clamp(2rem,5vw,4rem)' }}>
                Start Selling<br />Your Data <span className="text-cyan-400">Today</span>
              </h2>
              <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
                Join 1,200+ verified sellers earning passive income from their data assets.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register?role=seller">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
                    className="px-10 py-5 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-2xl font-black text-lg hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] transition-shadow">
                    Create Seller Account
                  </motion.button>
                </Link>
                <Link to="/pricing">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
                    className="px-10 py-5 bg-white/[0.06] border border-white/[0.11] text-white rounded-2xl font-bold text-lg hover:bg-white/10 transition-all">
                    View Pricing
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;