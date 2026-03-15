import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Lock, CheckCircle, RefreshCw } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import Input from '@/components/Input';
import api from '@/api/axios';

const ResetPassword = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const token = new URLSearchParams(location.search).get('token');

  const onSubmit = async (data: any) => {
    setLoading(true);
    setError(null);
    try {
      await api.post('/auth/reset-password', { ...data, token });
      navigate('/login?reset=success');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to reset password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-slate-800/40 backdrop-blur-3xl border border-slate-700/50 p-10 rounded-3xl shadow-2xl"
      >
        <div className="text-center mb-10">
          <div className="inline-flex p-3 bg-purple-600/20 rounded-2xl mb-4">
            <Lock className="w-8 h-8 text-purple-500" />
          </div>
          <h1 className="text-3xl font-bold text-white">New Password</h1>
          <p className="text-slate-400 mt-2">Create a secure password for your account.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <Input 
            label="New Password" 
            type="password" 
            placeholder="••••••••"
            error={errors.password?.message as string}
            {...register('password', { 
              required: 'Password is required',
              minLength: { value: 6, message: 'Minimum 6 characters' }
            })}
          />
          <Input 
            label="Confirm New Password" 
            type="password" 
            placeholder="••••••••"
            error={errors.confirmPassword?.message as string}
            {...register('confirmPassword', { 
              validate: (val: string) => {
                if (watch('password') !== val) {
                  return "Passwords do not match";
                }
              }
            })}
          />
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-4 rounded-xl transition-all shadow-xl shadow-blue-600/20 mt-6 flex items-center justify-center group"
          >
            {loading ? <RefreshCw className="animate-spin w-5 h-5" /> : 'Update Password'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default ResetPassword;
