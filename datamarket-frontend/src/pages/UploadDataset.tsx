import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Upload, Database, DollarSign, Info, FileText, CheckCircle, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Input from '@/components/Input';
import api from '@/api/axios';

const UploadDataset = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const navigate = useNavigate();

  const onSubmit = async (data: any) => {
    if (!file) {
      setError('Please select a dataset file.');
      return;
    }

    setLoading(true);
    setError(null);
    
    const formData = new FormData();
    formData.append('file', file);
    Object.keys(data).forEach(key => formData.append(key, data[key]));

    try {
      await api.post('/datasets', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      navigate('/seller/dashboard?upload=success');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to upload dataset.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter mb-4">Upload <span className="text-blue-500">Asset</span></h1>
        <p className="text-slate-400">Share your high-quality data and start earning commissions.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="bg-slate-800/20 border border-slate-700/50 p-8 rounded-[2.5rem]">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center">
                <Info className="w-5 h-5 mr-3 text-blue-500" /> Basic Information
              </h2>
              
              <Input 
                label="Dataset Title" 
                placeholder="e.g., Global E-commerce Sales 2025"
                error={errors.title?.message as string}
                {...register('title', { required: 'Title is required' })}
              />
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Description</label>
                <textarea 
                  className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all min-h-[120px] text-sm"
                  placeholder="Detailed breakdown of the dataset content and samples..."
                  {...register('description', { required: 'Description is required' })}
                ></textarea>
                {errors.description && <p className="text-red-500 text-xs mt-1 ml-1">{errors.description.message as string}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Category</label>
                  <select 
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm appearance-none"
                    {...register('category', { required: 'Category is required' })}
                  >
                    <option value="Healthcare">Healthcare</option>
                    <option value="Finance">Finance</option>
                    <option value="AI / ML">AI / ML</option>
                    <option value="Logistics">Logistics</option>
                  </select>
                </div>
                <Input 
                  label="Price (USD)" 
                  type="number"
                  placeholder="299"
                  error={errors.price?.message as string}
                  {...register('price', { required: 'Price is required' })}
                />
              </div>
            </div>

            <div className="bg-slate-800/20 border border-slate-700/50 p-8 rounded-[2.5rem]">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center">
                <Database className="w-5 h-5 mr-3 text-emerald-500" /> Data Source
              </h2>
              
              <div 
                className={`border-2 border-dashed rounded-3xl p-10 text-center transition-all ${
                  file ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-slate-700/50 hover:bg-slate-700/5'
                }`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]);
                }}
              >
                {file ? (
                  <div className="flex flex-col items-center">
                     <CheckCircle className="w-12 h-12 text-emerald-500 mb-4" />
                     <p className="text-white font-bold">{file.name}</p>
                     <p className="text-slate-500 text-xs">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                     <button type="button" onClick={() => setFile(null)} className="mt-4 text-red-400 text-xs hover:underline">Remove file</button>
                  </div>
                ) : (
                  <>
                    <Upload className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                    <p className="text-white font-medium mb-1">Click or drag dataset file</p>
                    <p className="text-slate-500 text-xs">CSV, JSON, ZIP (Max 500MB)</p>
                    <input 
                      type="file" 
                      className="hidden" 
                      id="dataset-upload" 
                      onChange={(e) => e.target.files && setFile(e.target.files[0])}
                    />
                    <label htmlFor="dataset-upload" className="mt-6 inline-block px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-xl text-white text-xs cursor-pointer transition-all">
                      Browse Files
                    </label>
                  </>
                )}
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                {error}
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center group"
            >
              {loading ? <RefreshCw className="animate-spin w-5 h-5" /> : 'Publish Dataset'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="bg-blue-600/10 border border-blue-500/20 p-6 rounded-3xl">
             <h3 className="text-blue-400 font-bold mb-3 flex items-center">
               <DollarSign className="w-4 h-4 mr-2" /> Commissions
             </h3>
             <p className="text-slate-300 text-xs leading-relaxed">
               You keep <span className="text-white font-bold">85%</span> of every sale. We handle the taxes and processing.
             </p>
          </div>
          <div className="bg-slate-800/40 p-6 rounded-3xl border border-slate-700/50">
             <h3 className="text-white font-bold mb-3 flex items-center">
               <FileText className="w-4 h-4 mr-2 text-slate-500" /> Quality Guidelines
             </h3>
             <ul className="space-y-2 text-[11px] text-slate-400">
               <li>• Column headers must be clear</li>
               <li>• No PII (Personal Identifiable Info)</li>
               <li>• Accurate data format tags</li>
               <li>• Preview samples must match data</li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadDataset;
