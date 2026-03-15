import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LogIn, Mail, Lock, ArrowRight, Github, Eye, EyeOff, Zap } from 'lucide-react';
import api from '@/api/axios';
import { useDispatch } from 'react-redux';
import { setCredentials, setLoading, setError } from '@/store/slices/authSlice';

/* ── Floating particle ── */
const Particle = ({ x, y, delay }: any) => (
  <motion.div
    className="absolute w-1 h-1 rounded-full bg-cyan-400/40 pointer-events-none"
    style={{ left: x, top: y }}
    animate={{ y: [0, -120, 0], opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
    transition={{ duration: 4 + delay, repeat: Infinity, delay, ease: 'easeInOut' }}
  />
);

/* ── Animated input ── */
const AnimatedInput = ({ label, type = 'text', placeholder, error, icon: Icon, ...rest }: any) => {
  const [focused, setFocused] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const isPass = type === 'password';

  return (
    <div className="mb-5">
      <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 ml-1">{label}</label>
      <motion.div
        animate={{
          boxShadow: focused
            ? '0 0 0 1px rgba(6,182,212,0.6), 0 0 20px rgba(6,182,212,0.15)'
            : error
              ? '0 0 0 1px rgba(239,68,68,0.5)'
              : '0 0 0 1px rgba(255,255,255,0.08)',
        }}
        className="relative rounded-xl overflow-hidden bg-white/[0.04]"
      >
        {Icon && (
          <Icon className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${focused ? 'text-cyan-400' : 'text-slate-600'}`} />
        )}
        <input
          type={isPass && showPass ? 'text' : type}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent text-white text-sm py-4 pl-11 pr-11 focus:outline-none placeholder:text-slate-600"
          {...rest}
        />
        {isPass && (
          <button type="button" onClick={() => setShowPass(!showPass)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-300 transition-colors">
            {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </motion.div>
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
            className="text-red-400 text-xs mt-1.5 ml-1">{error}</motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ════════════════════════════════════════ */
const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoadingLocal] = useState(false);

  const onSubmit = async (data: any) => {
    setAuthError(null);
    setLoadingLocal(true);
    dispatch(setLoading(true));
    try {
      const res = await api.post('/auth/login', data);
      dispatch(setCredentials({
        user: res.data.data.user,
        token: res.data.data.accessToken,
        refreshToken: res.data.data.refreshToken,
      }));
      navigate('/dashboard');
    } catch (err: any) {
      setAuthError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoadingLocal(false);
      dispatch(setLoading(false));
    }
  };

  const handleGoogleLogin = () => { window.location.href = 'http://localhost:5000/api/v1/auth/google'; };

  const particles = Array.from({ length: 18 }, (_, i) => ({
    x: `${Math.random() * 100}%`,
    y: `${Math.random() * 100}%`,
    delay: Math.random() * 4,
  }));

  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center px-4 py-12 relative overflow-hidden">

      {/* Background grid */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: `linear-gradient(rgba(6,182,212,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,0.03) 1px,transparent 1px)`, backgroundSize: '52px 52px' }} />

      {/* Ambient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Floating particles */}
      {particles.map((p, i) => <Particle key={i} {...p} />)}

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-md relative z-10"
      >
        {/* Card */}
        <div className="relative bg-white/[0.04] backdrop-blur-2xl border border-white/[0.09] rounded-3xl p-8 shadow-2xl overflow-hidden">

          {/* Top accent line */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />

          {/* Inner glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-cyan-500/[0.07] rounded-full blur-2xl pointer-events-none" />

          {/* Header */}
          <div className="text-center mb-8 relative z-10">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="inline-flex p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl mb-5"
            >
              <Zap className="w-8 h-8 text-cyan-400" />
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="text-3xl font-black text-white tracking-tight">Welcome Back</motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              className="text-slate-500 text-sm mt-2">Sign in to manage your data assets</motion.p>
          </div>

          {/* Error alert */}
          <AnimatePresence>
            {authError && (
              <motion.div initial={{ opacity: 0, y: -10, height: 0 }} animate={{ opacity: 1, y: 0, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                className="mb-5 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm flex items-start gap-3">
                <span className="text-red-500 mt-0.5">⚠</span>
                {authError}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="relative z-10">
            <AnimatedInput
              label="Email Address"
              type="email"
              placeholder="name@company.com"
              icon={Mail}
              error={errors.email?.message as string}
              {...register('email', { required: 'Email is required' })}
            />
            <AnimatedInput
              label="Password"
              type="password"
              placeholder="••••••••"
              icon={Lock}
              error={errors.password?.message as string}
              {...register('password', { required: 'Password is required' })}
            />

            <div className="flex justify-end mb-6">
              <Link to="/forgot-password" className="text-xs text-cyan-400 hover:text-cyan-300 font-bold tracking-wide transition-colors">
                Forgot Password?
              </Link>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02, boxShadow: '0 0 32px rgba(6,182,212,0.4)' }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-black rounded-xl flex items-center justify-center gap-3 disabled:opacity-50 transition-all mb-5 relative overflow-hidden group"
            >
              {/* Shimmer sweep */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              {loading ? (
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
              ) : (
                <>Sign In <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="relative mb-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/[0.07]" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-4 bg-[#0a0f1e] text-slate-600 text-xs uppercase tracking-widest">Or continue with</span>
            </div>
          </div>

          {/* OAuth */}
          <div className="grid grid-cols-2 gap-3 relative z-10">
            <motion.button whileHover={{ scale: 1.03, borderColor: 'rgba(255,255,255,0.2)' }} whileTap={{ scale: 0.97 }}
              onClick={handleGoogleLogin}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm font-bold text-white transition-all">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                <path fill="#4285F4" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </motion.button>
            <motion.button whileHover={{ scale: 1.03, borderColor: 'rgba(255,255,255,0.2)' }} whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm font-bold text-white transition-all">
              <Github className="w-4 h-4" /> GitHub
            </motion.button>
          </div>

          <p className="text-center text-slate-500 text-sm mt-6 relative z-10">
            Don't have an account?{' '}
            <Link to="/register" className="text-cyan-400 hover:text-cyan-300 font-bold transition-colors">
              Join the network
            </Link>
          </p>
        </div>

        {/* Bottom trust badges */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          className="flex items-center justify-center gap-6 mt-6">
          {['256-bit SSL', 'GDPR Compliant', 'Zero Data Sharing'].map((t, i) => (
            <span key={i} className="text-slate-600 text-[10px] uppercase tracking-widest flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-emerald-500/60 inline-block" />{t}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login;