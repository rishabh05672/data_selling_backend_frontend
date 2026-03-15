import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, Database, DollarSign, Upload, 
  BarChart3, Settings, MoreVertical, Plus 
} from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import { 
  Chart as ChartJS, CategoryScale, LinearScale, 
  BarElement, Title, Tooltip, Legend 
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const SellerDashboard = () => {
  const stats = [
    { label: 'Total Earnings', value: '$12,450', change: '+12.5%', icon: <DollarSign className="w-5 h-5 text-emerald-400" /> },
    { label: 'Active Datasets', value: '8', icon: <Database className="w-5 h-5 text-blue-400" /> },
    { label: 'Monthly Sales', value: '142', change: '+5.2%', icon: <TrendingUp className="w-5 h-5 text-purple-400" /> },
  ];

  const salesData = {
    labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
    datasets: [{
      label: 'Sales ($)',
      data: [400, 600, 800, 350, 900, 1100, 950],
      backgroundColor: 'rgba(59, 130, 246, 0.8)',
      borderRadius: 10,
    }]
  };

  return (
    <div className="py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-black text-white uppercase italic tracking-tighter">Seller <span className="text-emerald-500">Hub</span></h1>
          <p className="text-slate-400 text-sm">Monitor your sales performance and manage uploads.</p>
        </div>
        <div className="flex space-x-4">
           <button className="px-6 py-3 bg-slate-800 border border-slate-700 rounded-2xl text-white text-sm font-bold flex items-center hover:bg-slate-700 transition-all">
             <BarChart3 className="w-4 h-4 mr-2" /> View Analytics
           </button>
           <button className="px-6 py-3 bg-emerald-600 rounded-2xl text-white text-sm font-bold flex items-center hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/20 group">
             <Plus className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform" /> Upload New Dataset
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, i) => (
          <div key={i} className="p-8 bg-slate-800/20 border border-slate-700/50 rounded-3xl">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-slate-900 rounded-2xl">
                {stat.icon}
              </div>
              {stat.change && (
                <span className="text-emerald-500 text-xs font-black bg-emerald-500/10 px-2 py-1 rounded">
                   {stat.change}
                </span>
              )}
            </div>
            <div className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</div>
            <div className="text-3xl font-black text-white">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-800/40 border border-slate-700/50 rounded-[2.5rem] p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-white flex items-center">
               Weekly Revenue
            </h2>
            <Settings className="w-4 h-4 text-slate-500 cursor-pointer" />
          </div>
          <div className="h-64">
            <Bar data={salesData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="bg-slate-800/40 border border-slate-700/50 rounded-[2.5rem] p-8">
          <h2 className="text-xl font-bold text-white mb-8">Your Top Models</h2>
          <div className="space-y-6">
            {[
              { name: 'Financial Trends v2', sales: '$4,200', img: '💰' },
              { name: 'Health Metrics API', sales: '$2,800', img: '🏥' },
              { name: 'Real Estate Geo', sales: '$1,950', img: '🏠' },
              { name: 'Vehicle Logs', sales: '$1,100', img: '🚗' },
            ].map((d, i) => (
              <div key={i} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center space-x-4">
                   <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-xl">{d.img}</div>
                   <div>
                     <p className="text-white font-bold group-hover:text-emerald-400 transition-colors">{d.name}</p>
                     <p className="text-slate-500 text-xs">Recently Updated</p>
                   </div>
                </div>
                <div className="text-right">
                   <p className="text-white font-bold">{d.sales}</p>
                   <MoreVertical className="w-4 h-4 text-slate-500 ml-auto mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
