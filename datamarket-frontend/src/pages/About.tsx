import { motion } from 'framer-motion';
import { Users, Database, Globe, Star } from 'lucide-react';

const About = () => {
  return (
    <div className="py-20">
      {/* Hero */}
      <section className="px-4 text-center mb-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter uppercase italic">
            Revolutionizing the <br /> <span className="text-emerald-500">Data</span> Life Cycle
          </h1>
          <p className="text-xl text-slate-400 font-light leading-relaxed">
            DataMarket Pro was born out of a simple problem: quality data is hard to find, and harder to monetize reliably. We built the bridge.
          </p>
        </motion.div>
      </section>

      {/* Values */}
      <section className="px-4 mb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-slate-800/20 p-12 rounded-[3rem] border border-slate-700/50">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <Database className="mr-4 text-blue-500" /> Our Mission
            </h2>
            <p className="text-slate-400 leading-relaxed">
              To democratize access to high-quality information. We believe every data point has value, and every researcher deserves a trusted source. Our platform uses advanced algorithmic quality scoring to ensure that what you see is what you get.
            </p>
          </div>
          <div className="bg-slate-800/20 p-12 rounded-[3rem] border border-slate-700/50">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <Globe className="mr-4 text-emerald-500" /> Global Impact
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Serving 150+ countries, we facilitate the flow of intelligence across borders. From healthcare data in Brazil to financial indices in Japan, we enable the global AI revolution.
            </p>
          </div>
        </div>
      </section>

      {/* Team Intro */}
      <section className="px-4 py-24 bg-slate-950/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-12">Trusted by 10,000+ Teams</h2>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale filter hover:grayscale-0 transition-all duration-700">
            {/* Logos could go here */}
            <h3 className="text-2xl font-black text-slate-200">DATACO</h3>
            <h3 className="text-2xl font-black text-slate-200">INSIGHTS.AI</h3>
            <h3 className="text-2xl font-black text-slate-200">QUANTLAB</h3>
            <h3 className="text-2xl font-black text-slate-200">INFONEX</h3>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
