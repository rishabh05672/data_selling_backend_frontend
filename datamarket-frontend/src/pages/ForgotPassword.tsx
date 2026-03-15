import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, Send, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Input from '@/components/Input';
import api from '@/api/axios';

const ForgotPassword = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (data: any) => {
    setLoading(true);
    setError(null);
    try {
      await api.post('/auth/forgot-password', data);
      setSubmitted(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send reset link.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-slate-800/40 backdrop-blur-3xl border border-slate-700/50 p-12 rounded-3xl text-center shadow-2xl"
        >
          <div className="inline-flex p-4 bg-emerald-500/20 rounded-2xl mb-6">
            <CheckCircle className="w-10 h-10 text-emerald-500" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Email Sent</h1>
          <p className="text-slate-400 mb-8 leading-relaxed">
            We've sent a password reset link to your email address. Please check your inbox.
          </p>
          <Link to="/login" className="text-blue-400 hover:text-blue-300 font-bold flex items-center justify-center">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Login
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-slate-800/40 backdrop-blur-3xl border border-slate-700/50 p-10 rounded-3xl shadow-2xl"
      >
        <Link to="/login" className="inline-flex items-center text-slate-500 hover:text-white mb-8 text-sm transition-colors group">
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Login
        </Link>
        
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white mb-2">Password Recovery</h1>
          <p className="text-slate-400">Enter your email and we'll send you a link to reset your password.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <Input 
            label="Email Address" 
            placeholder="name@company.com"
            error={errors.email?.message as string}
            {...register('email', { required: 'Email is required' })}
            type="email"
          />
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-4 rounded-xl transition-all shadow-xl shadow-blue-600/20 mt-4 flex items-center justify-center group"
          >
            {loading ? 'Sending...' : 'Send Reset Link'} <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
