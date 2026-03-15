import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Database, MessageSquare, Info, History } from 'lucide-react';

const DatasetRequest = () => {
  const [submitted, setSubmitted] = useState(false);

  const pastRequests = [
    { id: 1, title: 'Indian Agriculture Yields 2024', status: 'In Review', date: '2 days ago' },
    { id: 2, title: 'E-vehicle Charging Logs (Global)', status: 'Approved', date: '1 week ago' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter mb-4">Request <span className="text-blue-500">Data</span></h1>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed font-light">
            Can't find the dataset you need? Tell us what you're looking for, and our network of data providers will source it for you.
          </p>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
            <div className="bg-slate-800/20 border border-slate-700/50 p-8 rounded-[2.5rem] shadow-xl">
               <div className="mb-4">
                 <label className="block text-sm font-medium text-slate-300 mb-2 ml-1">Target Dataset Name</label>
                 <input className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" placeholder="e.g., Brazilian Coffee Exports Q4" />
               </div>
               <div className="mb-4">
                 <label className="block text-sm font-medium text-slate-300 mb-2 ml-1">Detailed Requirements</label>
                 <textarea className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-white min-h-[150px] focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" placeholder="Formats, timeframe, specific attributes needed..." />
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2 ml-1">Budget Range (USD)</label>
                    <input className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" placeholder="$500 - $1K" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2 ml-1">Urgency</label>
                    <select className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all">
                       <option>Standard (7-10 days)</option>
                       <option>Urgent (48 hours)</option>
                       <option>Exploratory</option>
                    </select>
                  </div>
               </div>
            </div>
            
            <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl flex items-center justify-center transition-all transform hover:scale-[1.01] shadow-xl shadow-blue-600/20 group">
              Submit Request <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>

        <div>
           <h2 className="text-xl font-bold text-white mb-8 flex items-center">
             <History className="w-5 h-5 mr-3 text-slate-500" /> Previous Requests
           </h2>
           <div className="space-y-4">
             {pastRequests.map(req => (
               <div key={req.id} className="p-6 bg-slate-800/20 border border-slate-700/50 rounded-3xl flex items-center justify-between group">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-slate-900 rounded-xl">
                       <Database className="w-5 h-5 text-blue-500" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold group-hover:text-blue-400 transition-colors uppercase tracking-tight text-sm">{req.title}</h4>
                      <p className="text-slate-500 text-[10px]">{req.date}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    req.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-yellow-500/10 text-yellow-500'
                  }`}>
                    {req.status.toUpperCase()}
                  </span>
               </div>
             ))}
           </div>

           <div className="mt-12 bg-slate-800/20 border border-slate-700/50 p-8 rounded-[2rem]">
              <h3 className="text-white font-bold mb-4 flex items-center">
                 <Info className="w-4 h-4 mr-2 text-blue-500" /> How It Works
              </h3>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-slate-900 rounded flex items-center justify-center text-[10px] font-bold text-white shrink-0 mr-3">1</span>
                  Post your specific data requirements and budget.
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-slate-900 rounded flex items-center justify-center text-[10px] font-bold text-white shrink-0 mr-3">2</span>
                  Providers bid on your request with samples.
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-slate-900 rounded flex items-center justify-center text-[10px] font-bold text-white shrink-0 mr-3">3</span>
                  You review samples and hire a provider.
                </li>
              </ul>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DatasetRequest;
