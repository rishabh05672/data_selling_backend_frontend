import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, SlidersHorizontal, Grid, List as ListIcon,
  Loader2, Database, ArrowRight, Star, X, ChevronDown, Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '@/api/axios';

/* ── Skeleton card ── */
const SkeletonCard = () => (
  <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 overflow-hidden">
    <div className="w-full h-40 rounded-xl mb-4 bg-white/[0.05] animate-pulse" />
    <div className="h-3 w-1/3 rounded-full bg-white/[0.06] mb-3 animate-pulse" />
    <div className="h-5 w-3/4 rounded-full bg-white/[0.05] mb-2 animate-pulse" />
    <div className="h-3 w-1/2 rounded-full bg-white/[0.04] animate-pulse" />
  </div>
);

/* ── Single dataset card ── */
const DatasetCard = ({ dataset, viewMode, index }: any) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ delay: index * 0.05, duration: 0.45 }}
    whileHover={{ y: viewMode === 'grid' ? -8 : -3, scale: 1.01 }}
    className={`relative bg-white/[0.03] border border-white/[0.08] hover:border-cyan-500/40 transition-all rounded-2xl overflow-hidden group cursor-pointer
      ${viewMode === 'list' ? 'flex items-center gap-6 p-5' : 'p-6'}`}
  >
    {/* Hover glow overlay */}
    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

    {/* Thumbnail */}
    <div className={`bg-slate-900/60 rounded-xl flex items-center justify-center flex-shrink-0
      ${viewMode === 'list' ? 'w-20 h-20' : 'w-full h-44 mb-5'}`}>
      <Database className="w-9 h-9 text-cyan-500/30 group-hover:text-cyan-500/60 group-hover:scale-110 transition-all duration-300" />
    </div>

    <div className="flex-1 min-w-0">
      <div className="flex items-start justify-between mb-2 gap-3">
        <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-[10px] font-bold uppercase tracking-widest rounded border border-cyan-500/20 flex-shrink-0">
          {dataset.category}
        </span>
        <span className="text-xl font-black text-white flex-shrink-0">${dataset.price}</span>
      </div>

      <h3 className="text-white font-bold mb-2 group-hover:text-cyan-400 transition-colors line-clamp-1 uppercase tracking-tight text-sm md:text-base">
        {dataset.title}
      </h3>
      <p className="text-slate-500 text-xs line-clamp-2 mb-4 leading-relaxed">{dataset.description}</p>

      <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-1.5">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-5 h-5 rounded-full bg-slate-700 border-2 border-slate-900" />
            ))}
          </div>
          <span className="text-xs text-slate-500">42 sold</span>
        </div>
        <Link to={`/dataset/${dataset.id}`}>
          <motion.div whileHover={{ x: 3 }}
            className="p-2 bg-cyan-600/20 rounded-lg text-cyan-400 group-hover:bg-cyan-600 group-hover:text-white transition-all">
            <ArrowRight className="w-4 h-4" />
          </motion.div>
        </Link>
      </div>
    </div>
  </motion.div>
);

/* ── Category pill ── */
const CategoryPill = ({ label, active, onClick }: any) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.96 }}
    onClick={onClick}
    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300
      ${active
        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-600/20'
        : 'bg-white/[0.04] border border-white/[0.08] text-slate-400 hover:text-white hover:border-white/20'
      }`}
  >
    {label}
  </motion.button>
);

/* ════════════════════════════════════════ */
const Marketplace = () => {
  const [datasets, setDatasets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState(5000);
  const [sortBy, setSortBy] = useState('Latest');
  const [focused, setFocused] = useState(false);

  const categories = ['All', 'AI / ML', 'Healthcare', 'Finance', 'Logistics', 'Real Estate'];
  const sorts = ['Latest', 'Price: Low→High', 'Price: High→Low', 'Most Popular'];

  useEffect(() => { fetchDatasets(); }, [category]);

  const fetchDatasets = async () => {
    setLoading(true);
    try {
      const res = await api.get('/datasets', { params: { category, search } });
      setDatasets(res.data.data.datasets);
    } catch {
      setDatasets([]);
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => { setCategory(''); setSearch(''); setPriceRange(5000); };

  return (
    <div className="min-h-screen bg-[#030712]">

      {/* ── Top hero bar ── */}
      <div className="relative border-b border-white/[0.06] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: `linear-gradient(rgba(6,182,212,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,0.03) 1px,transparent 1px)`, backgroundSize: '48px 48px' }} />
        <div className="absolute top-0 left-0 w-96 h-32 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-32 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 py-10 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-400 text-xs font-bold tracking-[0.25em] uppercase">Live Marketplace</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-1">
              Global <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Data Hub</span>
            </h1>
            <p className="text-slate-500 text-sm">Discover premium datasets for your next AI breakthrough.</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* ── Search + controls ── */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="flex flex-col md:flex-row gap-4 mb-8">

          {/* Search */}
          <motion.div animate={{ boxShadow: focused ? '0 0 40px rgba(6,182,212,0.18),0 0 0 1px rgba(6,182,212,0.4)' : '0 0 0 1px rgba(255,255,255,0.07)' }}
            className="flex-1 relative rounded-2xl bg-white/[0.04] backdrop-blur-xl overflow-hidden">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
            <input type="text" placeholder="Search datasets, categories, keywords..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={e => e.key === 'Enter' && fetchDatasets()}
              className="w-full bg-transparent border-none text-white focus:outline-none text-sm py-4 pl-11 pr-4 placeholder:text-slate-600" />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            )}
          </motion.div>

          {/* Filter toggle */}
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={() => setFilterOpen(!filterOpen)}
            className={`flex items-center gap-2 px-5 py-4 rounded-2xl border text-sm font-bold transition-all
              ${filterOpen ? 'bg-cyan-600 border-cyan-600 text-white' : 'bg-white/[0.04] border-white/[0.08] text-slate-400 hover:text-white hover:border-white/20'}`}>
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </motion.button>

          {/* Sort */}
          <div className="relative">
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              className="appearance-none bg-white/[0.04] border border-white/[0.08] text-slate-300 text-sm font-bold rounded-2xl px-5 py-4 pr-10 focus:outline-none focus:border-cyan-500/50 transition-all cursor-pointer">
              {sorts.map(s => <option key={s} value={s} className="bg-slate-900">{s}</option>)}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
          </div>

          {/* View toggle */}
          <div className="flex bg-white/[0.04] border border-white/[0.08] p-1 rounded-xl gap-1">
            {([['grid', <Grid className="w-4 h-4" />], ['list', <ListIcon className="w-4 h-4" />]] as any[]).map(([mode, icon]) => (
              <button key={mode} onClick={() => setViewMode(mode)}
                className={`p-2.5 rounded-lg transition-all ${viewMode === mode ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}>
                {icon}
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── Expanded filter panel ── */}
        <AnimatePresence>
          {filterOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-8">
              <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-3">Category</p>
                  <div className="flex flex-wrap gap-2">
                    {categories.map(c => (
                      <CategoryPill key={c} label={c} active={c === 'All' ? !category : category === c}
                        onClick={() => setCategory(c === 'All' ? '' : c)} />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-3">
                    Max Price: <span className="text-white">${priceRange.toLocaleString()}</span>
                  </p>
                  <input type="range" min={0} max={5000} value={priceRange}
                    onChange={e => setPriceRange(Number(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer" />
                  <div className="flex justify-between text-xs text-slate-600 mt-1">
                    <span>$0</span><span>$5,000+</span>
                  </div>
                </div>
                <div className="flex items-end">
                  <button onClick={clearFilters}
                    className="w-full py-3 bg-white/[0.04] border border-white/[0.08] text-slate-400 hover:text-white hover:border-white/20 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2">
                    <X className="w-4 h-4" /> Clear All Filters
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Category pills (quick filter) ── */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="flex gap-2 flex-wrap mb-8">
          {categories.map(c => (
            <CategoryPill key={c} label={c} active={c === 'All' ? !category : category === c}
              onClick={() => setCategory(c === 'All' ? '' : c)} />
          ))}
        </motion.div>

        {/* ── Results count ── */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-slate-500 text-sm">
            Showing <span className="text-white font-bold">{datasets.length}</span> results
            {category && <span> in <span className="text-cyan-400 font-bold">{category}</span></span>}
          </p>
          {(category || search) && (
            <button onClick={clearFilters} className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors">
              <X className="w-3 h-3" /> Clear filters
            </button>
          )}
        </div>

        {/* ── Grid / List ── */}
        {loading ? (
          <div className={`${viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}`}>
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : datasets.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-32 bg-white/[0.02] rounded-3xl border border-dashed border-white/[0.08]">
            <Database className="w-16 h-16 text-slate-700 mb-4" />
            <p className="text-slate-400 text-lg font-bold mb-2">No datasets found</p>
            <p className="text-slate-600 text-sm mb-6">Try adjusting your filters or search terms</p>
            <button onClick={clearFilters}
              className="px-6 py-3 bg-cyan-600/20 border border-cyan-500/30 text-cyan-400 rounded-xl text-sm font-bold hover:bg-cyan-600 hover:text-white transition-all">
              Clear Filters
            </button>
          </motion.div>
        ) : (
          <motion.div layout
            className={viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'}>
            <AnimatePresence mode="popLayout">
              {datasets.map((d: any, i: number) => (
                <DatasetCard key={d.id} dataset={d} viewMode={viewMode} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ── Load more ── */}
        {!loading && datasets.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="flex justify-center mt-16">
            <motion.button whileHover={{ scale: 1.04, boxShadow: '0 0 32px rgba(6,182,212,0.25)' }} whileTap={{ scale: 0.97 }}
              className="px-10 py-4 bg-white/[0.04] border border-white/[0.1] text-white rounded-2xl font-bold text-sm hover:border-cyan-500/40 transition-all flex items-center gap-3">
              <Loader2 className="w-4 h-4" /> Load More Datasets
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Marketplace;