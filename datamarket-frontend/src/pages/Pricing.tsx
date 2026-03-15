import { motion } from 'framer-motion';
import { Check, Zap, Rocket, Building } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      icon: <Zap className="w-5 h-5 text-blue-400" />,
      price: "0",
      description: "Perfect for exploring the data market.",
      features: ["Browse All Datasets", "Download Free Samples", "Community Support", "API Access (Limited)"],
      buttonText: "Get Started",
      highlight: false
    },
    {
      name: "Pro",
      icon: <Rocket className="w-5 h-5 text-emerald-400" />,
      price: "49",
      description: "Best for data researchers & analysts.",
      features: ["10 Premium Downloads/mo", "Advanced Previews", "Standard API Support", "Priority Support"],
      buttonText: "Begin Pro Trial",
      highlight: true
    },
    {
      name: "Enterprise",
      icon: <Building className="w-5 h-5 text-blue-500" />,
      price: "299",
      description: "For scaling AI teams and corporations.",
      features: ["Unlimited Downloads", "Custom API Integration", "Dedicated Data Engineer", "SLA Guarantee"],
      buttonText: "Contact Sales",
      highlight: false
    }
  ];

  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6">Simple, Transparent <br /> <span className="text-blue-500 italic">Pricing</span></h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Choose the plan that fits your data research and machine learning requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-8 rounded-3xl border transition-all ${
                plan.highlight 
                ? 'bg-slate-800/40 border-blue-500/50 shadow-2xl shadow-blue-500/10' 
                : 'bg-slate-800/20 border-slate-700/50 hover:border-slate-600'
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-blue-600 text-white text-[10px] uppercase font-black px-3 py-1 rounded-full">
                  Recommended
                </div>
              )}
              
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-slate-900 rounded-lg">{plan.icon}</div>
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              </div>
              
              <div className="mb-6">
                <span className="text-4xl font-black text-white">${plan.price}</span>
                <span className="text-slate-500 text-sm"> / month</span>
              </div>
              
              <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                {plan.description}
              </p>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-slate-300">
                    <Check className="w-4 h-4 text-emerald-500 mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Link 
                to="/register" 
                className={`w-full block text-center py-4 rounded-xl font-bold transition-all ${
                  plan.highlight 
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg' 
                  : 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-700'
                }`}
              >
                {plan.buttonText}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
