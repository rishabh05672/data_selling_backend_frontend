import { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight, RefreshCw } from 'lucide-react';
import api from '@/api/axios';

const VerifyOTP = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [timer, setTimer] = useState(60);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const location = useLocation();
  const navigate = useNavigate();
  const email = new URLSearchParams(location.search).get('email');

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(timer - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return false;
    
    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
    
    // Move focus to next input
    if (element.value !== '' && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Backspace' && index > 0 && otp[index] === '') {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpString = otp.join('');
    if (otpString.length < 6) return;

    setLoading(true);
    setError(null);
    try {
      await api.post('/auth/verify-otp', { email, otp: otpString });
      navigate('/login?verified=true');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid OTP code. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (timer > 0) return;
    try {
      await api.post('/auth/resend-otp', { email });
      setTimer(60);
    } catch (err) {
      setError('Failed to resend OTP.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-slate-800/40 backdrop-blur-3xl border border-slate-700/50 p-8 rounded-3xl shadow-2xl"
      >
        <div className="text-center mb-10">
          <div className="inline-flex p-3 bg-blue-600/20 rounded-2xl mb-4">
            <ShieldCheck className="w-8 h-8 text-blue-500" />
          </div>
          <h1 className="text-3xl font-bold text-white">Verify Your Account</h1>
          <p className="text-slate-400 mt-2">We sent a code to <span className="text-blue-400 font-medium">{email || 'your email'}</span></p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        <div className="flex justify-between gap-2 mb-8">
          {otp.map((data, index) => (
            <input
              key={index}
              ref={el => inputs.current[index] = el}
              type="text"
              maxLength={1}
              className="w-12 h-14 bg-slate-900 border border-slate-700 rounded-xl text-center text-2xl font-black text-white focus:outline-none focus:border-blue-500 transition-all"
              value={data}
              onChange={e => handleChange(e.target, index)}
              onKeyDown={e => handleKeyDown(e, index)}
            />
          ))}
        </div>

        <button 
          onClick={handleVerify}
          disabled={loading || otp.join('').length < 6}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-4 rounded-xl transition-all shadow-xl shadow-blue-600/20 mb-8 flex items-center justify-center group"
        >
          {loading ? <RefreshCw className="animate-spin w-5 h-5" /> : 'Confirm Verification'} <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="text-center">
           <p className="text-sm text-slate-500">
             Didn't receive the code?{' '}
             <button 
               onClick={handleResend}
               disabled={timer > 0}
               className={`font-semibold ${timer > 0 ? 'text-slate-600 cursor-not-allowed' : 'text-blue-400 hover:text-blue-300'}`}
             >
               Resend {timer > 0 && `(${timer}s)`}
             </button>
           </p>
        </div>
      </motion.div>
    </div>
  );
};

export default VerifyOTP;
