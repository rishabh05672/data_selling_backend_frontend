import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Database, Download, Shield, Clock, FileText, 
  BarChart3, Globe, ArrowLeft, Star, Share2, 
  ShoppingCart, AlertCircle, Check, Heart
} from 'lucide-react';
import { Line } from 'react-chartjs-2';
import { 
  Chart as ChartJS, CategoryScale, LinearScale, 
  PointElement, LineElement, Title, Tooltip, Legend 
} from 'chart.js';
import api from '@/api/axios';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const DatasetDetail = () => {
  const { id } = useParams();
  const [dataset, setDataset] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDataset = async () => {
      try {
        const response = await api.get(`/datasets/${id}`);
        setDataset(response.data.data);
      } catch (err) {
        console.error('Error fetching dataset');
      } finally {
        setLoading(false);
      }
    };
    fetchDataset();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
       <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
    </div>
  );

  if (!dataset) return (
    <div className="min-h-screen flex items-center justify-center text-white">
      Dataset not found.
    </div>
  );

  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Data Density',
      data: [65, 59, 80, 81, 56, 55],
      borderColor: 'rgb(59, 130, 246)',
      backgroundColor: 'rgba(59, 130, 246, 0.5)',
      tension: 0.4,
    }]
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/marketplace" className="inline-flex items-center text-slate-500 hover:text-white mb-8 transition-colors group">
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Marketplace
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Info */}
        <div className="lg:col-span-2">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <div className="flex items-center space-x-4 mb-6">
              <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-bold uppercase rounded-full border border-blue-500/20">
                {dataset.category}
              </span>
              <div className="flex items-center text-yellow-500">
                <Star className="w-4 h-4 fill-current mr-1" />
                <span className="text-sm font-bold text-white">4.9</span>
                <span className="text-xs text-slate-500 ml-1">(128 reviews)</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase italic tracking-tighter">{dataset.title}</h1>
            <p className="text-slate-400 text-lg font-light leading-relaxed mb-8">
              {dataset.description}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {[
                { label: 'Format', value: 'CSV / JSON', icon: <FileText className="w-4 h-4" /> },
                { label: 'Size', value: '420 MB', icon: <Database className="w-4 h-4" /> },
                { label: 'Updated', value: '2 days ago', icon: <Clock className="w-4 h-4" /> },
                { label: 'Region', value: 'Global', icon: <Globe className="w-4 h-4" /> },
              ].map((item, i) => (
                <div key={i} className="bg-slate-800/20 p-4 rounded-2xl border border-slate-700/50">
                  <div className="text-slate-500 mb-1 flex items-center text-xs uppercase tracking-wider">
                    <span className="mr-2">{item.icon}</span> {item.label}
                  </div>
                  <div className="text-white font-bold">{item.value}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Preview Section */}
          <div className="bg-slate-800/40 backdrop-blur-3xl border border-slate-700/50 rounded-[2.5rem] p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-8 flex items-center italic">
              <BarChart3 className="mr-3 text-blue-500" /> Interactive Sample Preview
            </h2>
            
            <div className="aspect-video w-full bg-slate-900/50 rounded-2xl p-6 mb-8 border border-slate-800">
              <Line data={chartData} options={{ maintainAspectRatio: false }} />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-slate-500 border-b border-slate-700/50">
                    <th className="pb-4 font-medium uppercase tracking-wider">ID</th>
                    <th className="pb-4 font-medium uppercase tracking-wider">Timestamp</th>
                    <th className="pb-4 font-medium uppercase tracking-wider">Metric_A</th>
                    <th className="pb-4 font-medium uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                   {[1,2,3,4].map(i => (
                     <tr key={i} className="border-b border-slate-800/50">
                       <td className="py-4 font-mono text-blue-400">#RX-00{i}</td>
                       <td className="py-4">2026-03-12 14:2{i}</td>
                       <td className="py-4">{Math.random().toFixed(4)}</td>
                       <td className="py-4"><span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded text-[10px]">VERIFIED</span></td>
                     </tr>
                   ))}
                </tbody>
              </table>
              <div className="pt-4 text-center">
                 <p className="text-xs text-slate-500 italic">Showing only first 5 rows of 1,242,000 total records.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Pricing & Meta */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 space-y-6">
            <div className="bg-slate-800/40 backdrop-blur-3xl border border-slate-700/50 rounded-[2.5rem] p-8 shadow-2xl">
              <div className="mb-6">
                 <span className="text-slate-500 text-sm uppercase font-bold tracking-widest block mb-2">License Price</span>
                 <div className="flex items-end space-x-2">
                    <span className="text-5xl font-black text-white">${dataset.price}</span>
                    <span className="text-slate-500 text-sm mb-2">/ lifetime access</span>
                 </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center text-sm text-slate-300">
                  <Check className="w-4 h-4 text-emerald-500 mr-3 shrink-0" />
                  Commercial Use License
                </div>
                <div className="flex items-center text-sm text-slate-300">
                  <Check className="w-4 h-4 text-emerald-500 mr-3 shrink-0" />
                  API Integration Ready
                </div>
                <div className="flex items-center text-sm text-slate-300">
                  <Check className="w-4 h-4 text-emerald-500 mr-3 shrink-0" />
                  Cleaned & Categorized Metadata
                </div>
              </div>

              <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold flex items-center justify-center group mb-4 transition-all transform hover:scale-[1.02] shadow-xl shadow-blue-600/30">
                <ShoppingCart className="w-5 h-5 mr-2" /> Add to Cart
              </button>
              <button 
                onClick={() => {
                  const blob = new Blob(["id,timestamp,value\n1,2026-01-01,10.5\n2,2026-01-02,12.2"], { type: 'text/csv' });
                  const url = window.URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `Sample_${dataset.title.replace(/\s/g, '_')}.csv`;
                  a.click();
                }}
                className="w-full py-4 bg-white hover:bg-slate-100 text-slate-900 rounded-2xl font-bold flex items-center justify-center transition-all transform hover:scale-[1.02] mb-4"
              >
                <Download className="w-5 h-5 mr-2" /> Free Sample
              </button>
              
              <div className="flex items-center justify-center space-x-6 pt-4 border-t border-slate-700/50">
                 <button className="text-slate-500 hover:text-white transition-colors flex items-center text-xs">
                   <Share2 className="w-4 h-4 mr-1" /> Share
                 </button>
                 <button className="text-slate-500 hover:text-pink-500 transition-colors flex items-center text-xs">
                   <Heart className="w-4 h-4 mr-1" /> Wishlist
                 </button>
              </div>
            </div>

            <div className="bg-blue-600/10 border border-blue-500/20 rounded-3xl p-6">
              <h4 className="text-blue-400 font-bold mb-2 flex items-center">
                 <Shield className="w-4 h-4 mr-2" /> Data Guarantee
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                This dataset is protected by our Quality Assurance policy. If the data doesn't match the schema provided, you get a full refund within 48 hours.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-20 border-t border-slate-800/50 pt-20">
        <div className="flex items-center justify-between mb-12">
           <h2 className="text-3xl font-bold text-white flex items-center italic">
              User Reviews <span className="ml-4 px-3 py-1 bg-slate-800 text-blue-400 text-sm rounded-full not-italic tracking-normal">4.9 / 5.0</span>
           </h2>
           <button className="text-blue-400 hover:underline font-medium">Post a review</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {[1, 2].map(i => (
             <div key={i} className="bg-slate-800/20 border border-slate-700/50 rounded-3xl p-8 hover:border-slate-600 transition-colors">
                <div className="flex items-center justify-between mb-6">
                   <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-blue-500 font-bold border border-slate-800">U{i}</div>
                      <div>
                        <p className="text-white font-bold text-sm">DataScientist_0{i}</p>
                        <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Verified Purchase</p>
                      </div>
                   </div>
                   <div className="flex items-center text-yellow-500">
                      {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-current" />)}
                   </div>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed italic">
                  "The quality of the metadata in this dataset is exceptional. Saved us hundreds of hours in data cleaning for our ML models. Highly recommend for logistics researchers."
                </p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default DatasetDetail;
