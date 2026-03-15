import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, MessageSquare, Send } from 'lucide-react';
import Input from '@/components/Input';

const Contact = () => {
  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-4xl md:text-5xl font-black text-white mb-6">Let's Talk <span className="text-blue-500">Data</span></h1>
              <p className="text-slate-400 text-lg mb-12 font-light">
                Have questions about dataset licensing or technical integrations? Our team is here to help you navigate the data economy.
              </p>

              <div className="space-y-8">
                <div className="flex items-start bg-slate-800/20 p-6 rounded-2xl border border-slate-700/50">
                  <div className="p-3 bg-blue-600/20 rounded-xl mr-6">
                    <Mail className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold mb-1">Email Us</h3>
                    <p className="text-slate-400 text-sm">support@datamarketpro.com</p>
                  </div>
                </div>

                <div className="flex items-start bg-slate-800/20 p-6 rounded-2xl border border-slate-700/50">
                  <div className="p-3 bg-emerald-600/20 rounded-xl mr-6">
                    <Phone className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold mb-1">Call Support</h3>
                    <p className="text-slate-400 text-sm">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start bg-slate-800/20 p-6 rounded-2xl border border-slate-700/50">
                  <div className="p-3 bg-purple-600/20 rounded-xl mr-6">
                    <MapPin className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold mb-1">Visit Us</h3>
                    <p className="text-slate-400 text-sm">Tech Plaza, Silicon Valley, CA</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-8 md:p-12 bg-slate-800/40 backdrop-blur-3xl border border-slate-700/50 rounded-3xl shadow-2xl"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="First Name" placeholder="John" />
                <Input label="Last Name" placeholder="Doe" />
              </div>
              <Input label="Work Email" type="email" placeholder="john@company.com" />
              <div className="mb-4 w-full">
                <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">Message</label>
                <textarea 
                  className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all min-h-[150px]"
                  placeholder="How can we help?"
                ></textarea>
              </div>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center shadow-lg shadow-blue-600/20">
                Send Message <Send className="ml-2 w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
