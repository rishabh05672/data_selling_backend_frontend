import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Trash2, ShoppingCart, Database, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Wishlist = () => {
  const [items, setItems] = useState([
    { id: 1, title: 'Neural Stock Predictor Core', category: 'Finance', price: 1200 },
    { id: 2, title: 'Satellite Agriculture Yields', category: 'Logistics', price: 450 },
  ]);

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
           <h1 className="text-4xl font-black text-white uppercase italic tracking-tighter">Your <span className="text-pink-500">Wishlist</span></h1>
           <Link to="/marketplace" className="text-slate-500 hover:text-white transition-colors flex items-center text-sm">
             Explore More <ArrowRight className="ml-2 w-4 h-4" />
           </Link>
        </div>
        
        {items.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-slate-800/20 border border-slate-700/50 rounded-[2.5rem] p-6 hover:border-pink-500/30 transition-all group"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-slate-900 rounded-2xl group-hover:bg-pink-500/10 transition-colors">
                      <Database className="w-6 h-6 text-pink-500" />
                    </div>
                    <button onClick={() => removeItem(item.id)} className="p-2 text-slate-500 hover:text-red-500 transition-colors">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-xs uppercase tracking-widest mb-6">{item.category}</p>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-slate-700/30">
                     <span className="text-2xl font-black text-white">${item.price}</span>
                     <button className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-600/20 transition-all active:scale-95">
                       <ShoppingCart className="w-5 h-5" />
                     </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-800/10 border border-dashed border-slate-700 rounded-[3rem]">
             <Heart className="w-16 h-16 text-slate-700 mx-auto mb-6" />
             <p className="text-slate-500">Your wishlist is lonely. Add some data!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
