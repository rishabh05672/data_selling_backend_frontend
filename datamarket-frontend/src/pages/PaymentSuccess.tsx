import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Download, Share2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const PaymentSuccess = () => {
  const location = useLocation();
  const sessionId = new URLSearchParams(location.search).get('session_id');

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl bg-slate-800/40 backdrop-blur-3xl border border-slate-700/50 p-12 rounded-[3rem] text-center shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-500 to-blue-500" />
        
        <div className="inline-flex p-6 bg-emerald-500/20 rounded-[2rem] mb-8 animate-pulse">
          <CheckCircle className="w-16 h-16 text-emerald-500" />
        </div>
        
        <h1 className="text-4xl font-black text-white mb-4 uppercase italic tracking-tighter">Payment <span className="text-emerald-500">Confirmed</span>!</h1>
        <p className="text-slate-400 text-lg mb-10 font-light leading-relaxed">
          Your transaction was successful. The dataset has been added to your library and is ready for download.
        </p>

        <div className="bg-slate-900/50 rounded-2xl p-6 mb-10 border border-slate-800 text-left">
           <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-2">Order ID</p>
           <p className="text-white font-mono text-sm break-all">{sessionId || 'TRX-99201-CONFIRMED'}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/dashboard" className="py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold flex items-center justify-center transition-all shadow-lg shadow-blue-600/20">
             <Download className="w-5 h-5 mr-2" /> Access Downloads
          </Link>
          <Link to="/marketplace" className="py-4 bg-slate-700 hover:bg-slate-600 text-white rounded-2xl font-bold flex items-center justify-center transition-all">
             Continue Shopping <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
        
        <div className="mt-8 flex justify-center space-x-6">
           <button className="text-xs text-slate-500 hover:text-white flex items-center transition-colors">
              <Share2 className="w-3 h-3 mr-2" /> Share your purchase
           </button>
        </div>
      </motion.div>
    </div>
  );
};

export default PaymentSuccess;
