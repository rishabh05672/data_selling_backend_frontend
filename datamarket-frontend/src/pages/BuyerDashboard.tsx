import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingBag, Database, CreditCard, User, 
  Download, Clock, CheckCircle, ArrowUpRight 
} from 'lucide-react';

const BuyerDashboard = () => {
  const stats = [
    { label: 'Purchased Datasets', value: '12', icon: <Database className="w-5 h-5" />, color: 'bg-blue-500' },
    { label: 'Total Spent', value: '$1,240', icon: <CreditCard className="w-5 h-5" />, color: 'bg-emerald-500' },
    { label: 'Downloads Today', value: '3', icon: <Download className="w-5 h-5" />, color: 'bg-purple-500' },
  ];

  const purchases = [
    { id: 1, title: 'Global Weather Atlas 2026', date: 'Oct 24, 2026', price: '199', status: 'Active' },
    { id: 2, title: 'E-commerce Trends Q3', date: 'Oct 20, 2026', price: '49', status: 'Active' },
    { id: 3, title: 'Healthcare Patient Records (Synthetic)', date: 'Oct 15, 2026', price: '599', status: 'Expiring Soon' },
  ];

  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white italic tracking-tighter uppercase">Buyer <span className="text-blue-500">Console</span></h1>
          <p className="text-slate-400 text-sm">Manage your data assets and subscriptions.</p>
        </div>
        <button className="px-6 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm font-bold flex items-center hover:bg-slate-700 transition-all">
          <User className="w-4 h-4 mr-2" /> Edit Profile
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 bg-slate-800/20 border border-slate-700/50 rounded-3xl"
          >
            <div className={`w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg shadow-blue-500/10`}>
              {stat.icon}
            </div>
            <div className="text-slate-500 text-xs uppercase font-bold tracking-widest mb-1">{stat.label}</div>
            <div className="text-3xl font-black text-white">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Recent Purchases */}
      <div className="bg-slate-800/40 border border-slate-700/50 rounded-[2.5rem] p-8">
        <h2 className="text-xl font-bold text-white mb-8 flex items-center">
          <ShoppingBag className="w-5 h-5 mr-3 text-blue-500" /> Recent Purchases
        </h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-500 border-b border-slate-700/50 text-xs uppercase tracking-widest">
                <th className="pb-4 font-bold">Dataset</th>
                <th className="pb-4 font-bold">Purchase Date</th>
                <th className="pb-4 font-bold">Price</th>
                <th className="pb-4 font-bold">Status</th>
                <th className="pb-4 font-bold">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {purchases.map((item) => (
                <tr key={item.id} className="border-b border-slate-800/50 group">
                  <td className="py-6 pr-4">
                    <div className="flex items-center">
                      <div className="p-2 bg-slate-900 rounded-lg mr-4">
                        <Database className="w-4 h-4 text-blue-500" />
                      </div>
                      <span className="text-white font-bold group-hover:text-blue-400 transition-colors">{item.title}</span>
                    </div>
                  </td>
                  <td className="py-6 text-slate-400">{item.date}</td>
                  <td className="py-6 font-bold text-white">${item.price}</td>
                  <td className="py-6">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      item.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-yellow-500/10 text-yellow-500'
                    }`}>
                      {item.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-6">
                    <button className="p-2 bg-slate-800 hover:bg-blue-600 rounded-lg text-white transition-all">
                      <Download className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BuyerDashboard;
