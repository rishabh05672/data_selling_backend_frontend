import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, Database, DollarSign, ShieldAlert, 
  Check, X, Search, MoreVertical, LayoutGrid 
} from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<'pending' | 'users' | 'revenue'>('pending');

  const stats = [
    { label: 'Total Volume', value: '$840K', icon: <DollarSign className="w-5 h-5 text-emerald-400" /> },
    { label: 'Active Sellers', value: '1,240', icon: <Users className="w-5 h-5 text-blue-400" /> },
    { label: 'Pending Validations', value: '14', icon: <ShieldAlert className="w-5 h-5 text-yellow-400" /> },
  ];

  const pendingDatasets = [
    { id: 'DS-990', seller: 'QuantumX', title: 'High-Frequency Trading Logs', price: '2,400', date: '2h ago' },
    { id: 'DS-985', seller: 'BioData Lab', title: 'Genomic Sequencing v4', price: '899', date: '5h ago' },
    { id: 'DS-982', seller: 'MarketInsiders', title: 'Retail Behavior Trends Asia', price: '450', date: '1d ago' },
  ];

  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-3xl font-black text-white italic uppercase tracking-tighter">Admin <span className="text-purple-500">Overlord</span></h1>
          <p className="text-slate-400 text-sm">High-level platform oversight and moderation.</p>
        </div>
        <div className="flex space-x-4">
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input type="text" placeholder="Search system..." className="bg-slate-800 border border-slate-700 rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-purple-500 transition-all" />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, i) => (
          <div key={i} className="p-8 bg-slate-800/20 border border-slate-700/50 rounded-[2rem] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full transition-transform group-hover:scale-110" />
            <div className="p-3 bg-slate-900 rounded-2xl w-fit mb-6">
              {stat.icon}
            </div>
            <div className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</div>
            <div className="text-3xl font-black text-white">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="bg-slate-800/40 border border-slate-700/50 rounded-[2.5rem] overflow-hidden">
        <div className="p-1 px-8 border-b border-slate-700/50 flex space-x-8">
           {['pending', 'users', 'revenue'].map(tab => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab as any)}
               className={`py-4 text-sm font-bold uppercase tracking-widest transition-all relative ${
                 activeTab === tab ? 'text-white' : 'text-slate-500 hover:text-slate-300'
               }`}
             >
               {tab}
               {activeTab === tab && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-purple-500" />}
             </button>
           ))}
        </div>

        <div className="p-8">
           {activeTab === 'pending' && (
             <div className="space-y-4">
               {pendingDatasets.map(item => (
                 <motion.div 
                   key={item.id}
                   initial={{ opacity: 0, x: -10 }}
                   animate={{ opacity: 1, x: 0 }}
                   className="p-6 bg-slate-900/40 rounded-3xl border border-slate-800 flex items-center justify-between group hover:border-purple-500/30 transition-all"
                 >
                   <div className="flex items-center space-x-6">
                     <div className="p-3 bg-slate-800 rounded-xl">
                       <LayoutGrid className="w-5 h-5 text-purple-500" />
                     </div>
                     <div>
                       <h3 className="text-white font-bold line-clamp-1">{item.title}</h3>
                       <p className="text-slate-500 text-[10px] uppercase font-bold tracking-tighter">By {item.seller} • ${item.price} • {item.date}</p>
                     </div>
                   </div>
                   <div className="flex items-center space-x-3">
                     <button className="px-4 py-2 bg-emerald-600/20 text-emerald-500 rounded-xl text-xs font-bold hover:bg-emerald-600 hover:text-white transition-all">
                       Approve
                     </button>
                     <button className="px-4 py-2 bg-red-600/20 text-red-500 rounded-xl text-xs font-bold hover:bg-red-600 hover:text-white transition-all">
                       Reject
                     </button>
                     <button className="p-2 text-slate-500">
                       <MoreVertical className="w-4 h-4" />
                     </button>
                   </div>
                 </motion.div>
               ))}
             </div>
           )}
           {activeTab !== 'pending' && (
             <div className="h-64 flex items-center justify-center text-slate-600 italic">
               Module under construction...
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
