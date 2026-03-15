import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, Mail, Lock, User, ArrowRight, Eye, EyeOff, Check, Database, TrendingUp } from 'lucide-react';
import api from '@/api/axios';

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

/* ── Password strength ── */
const PasswordStrength = ({ password }: { password: string }) => {
  const checks = [
    { label: '8+ chars', ok: password.length >= 8 },
    { label: 'Uppercase', ok: /[A-Z]/.test(password) },
    { label: 'Number', ok: /\d/.test(password) },
    { label: 'Symbol', ok: /[^a-zA-Z0-9]/.test(password) },
  ];
  const score = checks.filter(c => c.ok).length;

  const barColor =
    score === 1 ? 'bg-red-500' :
      score === 2 ? 'bg-orange-500' :
        score === 3 ? 'bg-yellow-500' :
          score === 4 ? 'bg-emerald-500' : 'bg-white/10';

  const labelText = ['', 'Weak', 'Fair', 'Good', 'Strong'][score] ?? '';
  const labelColor =
    score === 1 ? 'text-red-400' :
      score === 2 ? 'text-orange-400' :
        score === 3 ? 'text-yellow-400' :
          score === 4 ? 'text-emerald-400' : '';

  if (!password) return null;

  return (
    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mb-5 overflow-hidden">
      <div className="flex gap-1 mb-2">
        {[0, 1, 2, 3].map(i => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${i < score ? barColor : 'bg-white/[0.08]'}`} />
        ))}
      </div>
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex gap-3 flex-wrap">
          {checks.map((c, i) => (
            <span key={i} className={`text-[10px] flex items-center gap-1 transition-colors ${c.ok ? 'text-emerald-400' : 'text-slate-600'}`}>
              <Check className="w-2.5 h-2.5" />{c.label}
            </span>
          ))}
        </div>
        {score > 0 && <span className={`text-[10px] font-bold ${labelColor}`}>{labelText}</span>}
      </div>
    </motion.div>
  );
};

/* ════════════════════════════════════════ */
const Register = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<'BUYER' | 'SELLER'>('BUYER');
  const [step, setStep] = useState(1);

  const password = watch('password', '');

  const onSubmit = async (data: any) => {
    setAuthError(null);
    setLoading(true);
    try {
      await api.post('/auth/register', { ...data, role });
      navigate('/verify-otp?email=' + encodeURIComponent(data.email));
    } catch (err: any) {
      setAuthError(err.response?.data?.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center px-4 py-12 relative overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: `linear-gradient(rgba(6,182,212,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,0.03) 1px,transparent 1px)`, backgroundSize: '52px 52px' }} />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'rgba(16,185,129,0.07)' }} />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'rgba(59,130,246,0.07)' }} />

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="w-full max-w-lg relative z-10">

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-3 mb-8">
          {[1, 2].map(s => (
            <div key={s} className="flex items-center gap-3">
              <motion.div animate={{ scale: step === s ? 1.1 : 1 }}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black border transition-all
                  ${step >= s ? 'bg-cyan-600 border-cyan-600 text-white shadow-lg shadow-cyan-600/30'
                    : 'bg-white/[0.04] border-white/[0.1] text-slate-600'}`}>
                {s}
              </motion.div>
              {s < 2 && (
                <div className="w-12 h-px bg-white/[0.08] relative overflow-hidden">
                  <motion.div animate={{ width: step > s ? '100%' : '0%' }}
                    className="absolute inset-y-0 left-0 bg-cyan-500" transition={{ duration: 0.4 }} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Card */}
        <div className="relative bg-white/[0.04] backdrop-blur-2xl border border-white/[0.09] rounded-3xl p-8 shadow-2xl overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-24 rounded-full blur-2xl pointer-events-none"
            style={{ background: 'rgba(16,185,129,0.06)' }} />

          {/* Header */}
          <div className="text-center mb-8 relative z-10">
            <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="inline-flex p-4 rounded-2xl mb-5"
              style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
              <UserPlus className="w-8 h-8 text-emerald-400" />
            </motion.div>
            <h1 className="text-3xl font-black text-white tracking-tight">Create Account</h1>
            <p className="text-slate-500 text-sm mt-2">
              {step === 1 ? 'Choose how you want to use the platform' : 'Fill in your account details'}
            </p>
          </div>

          {/* Error */}
          <AnimatePresence>
            {authError && (
              <motion.div initial={{ opacity: 0, y: -10, height: 0 }} animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-5 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                ⚠ {authError}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">

            {/* ── STEP 1 ── */}
            {step === 1 && (
              <motion.div key="step1"
                initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }} transition={{ duration: 0.3 }}>

                <div className="grid grid-cols-2 gap-4 mb-8">

                  {/* BUYER */}
                  <motion.button type="button" onClick={() => setRole('BUYER')}
                    whileHover={{ scale: 1.02, y: -3 }} whileTap={{ scale: 0.98 }}
                    className="relative p-5 rounded-2xl text-left overflow-hidden w-full transition-all"
                    style={{
                      background: role === 'BUYER' ? 'rgba(6,182,212,0.08)' : 'rgba(255,255,255,0.03)',
                      border: role === 'BUYER' ? '1px solid rgba(6,182,212,0.55)' : '1px solid rgba(255,255,255,0.08)',
                    }}>
                    {role === 'BUYER' && (
                      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />
                    )}
                    <div className="relative z-10">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                        style={{ background: role === 'BUYER' ? 'rgb(8,145,178)' : 'rgba(255,255,255,0.06)' }}>
                        <Database className={`w-5 h-5 ${role === 'BUYER' ? 'text-white' : 'text-slate-500'}`} />
                      </div>
                      <p className={`font-black text-sm tracking-tight mb-0.5 ${role === 'BUYER' ? 'text-white' : 'text-slate-400'}`}>Buyer</p>
                      <p className="text-[10px] text-slate-600 mb-3">I want to buy datasets</p>
                      {['Browse 50K+ datasets', 'Instant downloads', 'API access'].map((p, i) => (
                        <div key={i} className="flex items-center gap-1.5 mb-1">
                          <Check className={`w-3 h-3 flex-shrink-0 ${role === 'BUYER' ? 'text-cyan-400' : 'text-slate-700'}`} />
                          <span className={`text-[10px] ${role === 'BUYER' ? 'text-slate-300' : 'text-slate-600'}`}>{p}</span>
                        </div>
                      ))}
                    </div>
                    {role === 'BUYER' && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="absolute top-3 right-3 w-5 h-5 bg-cyan-500 rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </motion.div>
                    )}
                  </motion.button>

                  {/* SELLER */}
                  <motion.button type="button" onClick={() => setRole('SELLER')}
                    whileHover={{ scale: 1.02, y: -3 }} whileTap={{ scale: 0.98 }}
                    className="relative p-5 rounded-2xl text-left overflow-hidden w-full transition-all"
                    style={{
                      background: role === 'SELLER' ? 'rgba(16,185,129,0.08)' : 'rgba(255,255,255,0.03)',
                      border: role === 'SELLER' ? '1px solid rgba(16,185,129,0.55)' : '1px solid rgba(255,255,255,0.08)',
                    }}>
                    {role === 'SELLER' && (
                      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent" />
                    )}
                    <div className="relative z-10">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                        style={{ background: role === 'SELLER' ? 'rgb(5,150,105)' : 'rgba(255,255,255,0.06)' }}>
                        <TrendingUp className={`w-5 h-5 ${role === 'SELLER' ? 'text-white' : 'text-slate-500'}`} />
                      </div>
                      <p className={`font-black text-sm tracking-tight mb-0.5 ${role === 'SELLER' ? 'text-white' : 'text-slate-400'}`}>Seller</p>
                      <p className="text-[10px] text-slate-600 mb-3">I want to monetize data</p>
                      {['Keep 85% revenue', 'Analytics dashboard', 'Global reach'].map((p, i) => (
                        <div key={i} className="flex items-center gap-1.5 mb-1">
                          <Check className={`w-3 h-3 flex-shrink-0 ${role === 'SELLER' ? 'text-emerald-400' : 'text-slate-700'}`} />
                          <span className={`text-[10px] ${role === 'SELLER' ? 'text-slate-300' : 'text-slate-600'}`}>{p}</span>
                        </div>
                      ))}
                    </div>
                    {role === 'SELLER' && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="absolute top-3 right-3 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </motion.div>
                    )}
                  </motion.button>
                </div>

                <motion.button type="button"
                  whileHover={{ scale: 1.02, boxShadow: '0 0 32px rgba(6,182,212,0.35)' }} whileTap={{ scale: 0.98 }}
                  onClick={() => setStep(2)}
                  className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-black rounded-xl flex items-center justify-center gap-3 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  Continue as {role === 'BUYER' ? 'Buyer' : 'Seller'}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </motion.div>
            )}

            {/* ── STEP 2 ── */}
            {step === 2 && (
              <motion.div key="step2"
                initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3 }}>

                {/* Role badge */}
                <div className="flex items-center gap-2 mb-6 px-4 py-2 rounded-xl w-fit"
                  style={{
                    background: role === 'SELLER' ? 'rgba(16,185,129,0.1)' : 'rgba(6,182,212,0.1)',
                    border: `1px solid ${role === 'SELLER' ? 'rgba(16,185,129,0.3)' : 'rgba(6,182,212,0.3)'}`,
                  }}>
                  {role === 'SELLER'
                    ? <TrendingUp className="w-4 h-4 text-emerald-400" />
                    : <Database className="w-4 h-4 text-cyan-400" />}
                  <span className={`text-xs font-bold ${role === 'SELLER' ? 'text-emerald-400' : 'text-cyan-400'}`}>
                    Registering as {role}
                  </span>
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                  <AnimatedInput label="Full Name" placeholder="John Doe" icon={User}
                    error={errors.name?.message as string}
                    {...register('name', { required: 'Name is required' })} />
                  <AnimatedInput label="Email Address" type="email" placeholder="john@example.com" icon={Mail}
                    error={errors.email?.message as string}
                    {...register('email', { required: 'Email is required' })} />
                  <AnimatedInput label="Password" type="password" placeholder="••••••••" icon={Lock}
                    error={errors.password?.message as string}
                    {...register('password', {
                      required: 'Password is required',
                      minLength: { value: 6, message: 'Minimum 6 characters' },
                    })} />
                  <PasswordStrength password={password} />

                  <p className="text-xs text-slate-600 mb-6 px-1 leading-relaxed">
                    By creating an account, you agree to our{' '}
                    <Link to="/terms" className="text-cyan-400 hover:text-cyan-300 transition-colors">Terms of Service</Link>{' '}and{' '}
                    <Link to="/privacy" className="text-cyan-400 hover:text-cyan-300 transition-colors">Privacy Policy</Link>.
                  </p>

                  <div className="flex gap-3">
                    <motion.button type="button" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      onClick={() => setStep(1)}
                      className="px-6 py-4 bg-white/[0.04] border border-white/[0.08] text-slate-400 font-bold rounded-xl hover:text-white hover:border-white/20 transition-all text-sm">
                      ← Back
                    </motion.button>
                    <motion.button type="submit" disabled={loading}
                      whileHover={{ scale: 1.02, boxShadow: '0 0 32px rgba(6,182,212,0.35)' }} whileTap={{ scale: 0.98 }}
                      className="flex-1 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-black rounded-xl flex items-center justify-center gap-3 disabled:opacity-50 relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                      {loading ? (
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                      ) : (
                        <>Create Account <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
                      )}
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="text-center text-slate-500 text-sm mt-6 relative z-10">
            Already have an account?{' '}
            <Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-bold transition-colors">Sign in here</Link>
          </p>
        </div>

        {/* Trust badges */}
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

export default Register;