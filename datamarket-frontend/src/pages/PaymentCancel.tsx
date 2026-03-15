import { motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, RefreshCw, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const PaymentCancel = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl bg-slate-800/40 backdrop-blur-3xl border border-slate-700/50 p-12 rounded-[3rem] text-center shadow-2xl"
      >
        <div className="inline-flex p-6 bg-red-500/20 rounded-[2rem] mb-8">
          <AlertCircle className="w-16 h-16 text-red-500" />
        </div>
        
        <h1 className="text-4xl font-black text-white mb-4 uppercase italic tracking-tighter">Transaction <span className="text-red-500">Cancelled</span></h1>
        <p className="text-slate-400 text-lg mb-10 font-light leading-relaxed">
          The payment process was not completed. No funds were dedcuted from your account. If this was a mistake, you can try again from the cart.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/cart" className="py-4 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold flex items-center justify-center transition-all shadow-lg shadow-blue-600/20">
             <RefreshCw className="w-5 h-5 mr-2" /> Try Again
          </Link>
          <Link to="/contact" className="py-4 px-8 bg-slate-700 hover:bg-slate-600 text-white rounded-2xl font-bold flex items-center justify-center transition-all">
             <MessageCircle className="w-5 h-5 mr-2" /> Support
          </Link>
        </div>
        
        <Link to="/marketplace" className="mt-8 inline-flex items-center text-slate-500 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Marketplace
        </Link>
      </motion.div>
    </div>
  );
};

export default PaymentCancel;
