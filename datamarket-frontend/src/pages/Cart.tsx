import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Trash2, CreditCard, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
  const [items, setItems] = useState([
    { id: 1, title: 'Medical Research Dataset (2025)', category: 'Healthcare', price: 299 },
    { id: 2, title: 'Social Media Sentiment Stream', category: 'AI / ML', price: 89 },
  ]);

  const total = items.reduce((acc, item) => acc + item.price, 0);

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black text-white mb-12 uppercase italic tracking-tighter">Your <span className="text-blue-500">Cart</span></h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-4">
            {items.length > 0 ? items.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-6 bg-slate-800/20 border border-slate-700/50 rounded-3xl flex items-center justify-between group"
              >
                <div className="flex items-center space-x-6">
                  <div className="p-4 bg-slate-900 rounded-2xl">
                    <Zap className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold group-hover:text-blue-400 transition-colors">{item.title}</h3>
                    <p className="text-slate-500 text-xs uppercase tracking-widest">{item.category}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-8">
                  <span className="text-xl font-black text-white">${item.price}</span>
                  <button onClick={() => removeItem(item.id)} className="p-2 text-slate-500 hover:text-red-500 transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )) : (
              <div className="p-20 text-center bg-slate-800/10 border border-dashed border-slate-700 rounded-[3rem]">
                 <ShoppingCart className="w-20 h-20 text-slate-700 mx-auto mb-6" />
                 <p className="text-slate-500 text-lg">Your data cart is empty.</p>
                 <Link to="/marketplace" className="text-blue-500 hover:underline mt-4 inline-block">Browse Marketplace</Link>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="p-8 bg-slate-800/40 backdrop-blur-3xl border border-slate-700/50 rounded-[2.5rem] sticky top-28 shadow-2xl">
              <h2 className="text-xl font-bold text-white mb-8">Summary</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal</span>
                  <span className="text-white">${total}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Platform Fee (2%)</span>
                  <span className="text-white">${(total * 0.02).toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-slate-700/50 flex justify-between">
                  <span className="text-white font-bold text-lg">Total</span>
                  <span className="text-blue-500 font-black text-2xl">${(total * 1.02).toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold flex items-center justify-center shadow-lg shadow-blue-600/20 mb-6 group transition-all transform hover:scale-[1.02]">
                Checkout Now <CreditCard className="ml-2 w-5 h-5" />
              </button>
              
              <div className="flex items-center justify-center text-[10px] text-slate-500 uppercase tracking-widest">
                 <ShieldCheck className="w-3 h-3 mr-2 text-emerald-500" /> Secure Encryption Active
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
