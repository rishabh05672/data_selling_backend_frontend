import { Link } from 'react-router-dom';
import { Database, Twitter, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg">
                <Database className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                DataMarket<span className="text-blue-500 italic">Pro</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              The world's first premium marketplace for high-quality datasets. Empowering researchers and AI engineers with the tools they need.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-900 text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-900 text-slate-400 hover:bg-slate-700 hover:text-white transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-900 text-slate-400 hover:bg-blue-800 hover:text-white transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Marketplace</h3>
            <ul className="space-y-4">
              <li><Link to="/marketplace" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">All Datasets</Link></li>
              <li><Link to="/marketplace?cat=AI" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">AI / Machine Learning</Link></li>
              <li><Link to="/marketplace?cat=Finance" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Finance & Markets</Link></li>
              <li><Link to="/marketplace?cat=Healthcare" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Healthcare</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Company</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">About Us</Link></li>
              <li><Link to="/pricing" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Pricing Plans</Link></li>
              <li><Link to="/terms" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Newsletter</h3>
            <p className="text-slate-400 text-sm mb-4">Get updates on new datasets and trends.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button className="absolute right-2 top-2 p-1.5 bg-blue-600 rounded-lg text-white hover:bg-blue-700 transition-colors">
                <Mail className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-center">
          <p className="text-slate-500 text-xs mb-4 md:mb-0">
            © 2026 DataMarket Pro. All rights reserved. Built with ❤️ for the data community.
          </p>
          <div className="flex space-x-6 text-xs text-slate-500">
            <span>Status: Running</span>
            <span>Uptime: 99.9%</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
