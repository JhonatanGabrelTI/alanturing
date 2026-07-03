'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { portfolioCategories, portfolioItems } from '@/lib/constants';

export default function PortfolioSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredItems = portfolioItems.filter(
    (item) => activeCategory === 'Todos' || item.category === activeCategory
  );

  return (
    <section id="portfolio" className="section-padding bg-[#0D1224] relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] orb-blue blur-[120px] opacity-20 pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 relative z-10" ref={ref}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
              className="text-sm font-semibold tracking-wider text-purple-400 uppercase mb-4"
            >
              Nossas Entregas
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight"
            >
              Projetos que geram <span className="gradient-text-purple">impacto real</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide shrink-0"
          >
            {portfolioCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-purple-500/20 text-white border border-purple-500/50'
                    : 'bg-[#050816] text-gray-400 border border-white/5 hover:border-white/20 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="card-glass group cursor-pointer flex flex-col h-full overflow-hidden"
              >
                {/* Visual Area */}
                <div className={`h-48 md:h-56 w-full bg-gradient-to-br ${item.gradient} relative overflow-hidden shrink-0 p-6 flex flex-col justify-end`}>
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 mix-blend-overlay" />
                  
                  <div className="relative z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs font-mono text-white/90 border border-white/10 mb-3 inline-block">
                      {item.category}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-white drop-shadow-md">
                      {item.title}
                    </h3>
                  </div>
                </div>
                
                {/* Content Area */}
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                  <p className="text-gray-400 text-sm mb-6 flex-1">
                    {item.description}
                  </p>
                  
                  <div className="space-y-4 mt-auto">
                    <div className="flex flex-wrap gap-2">
                      {item.tech.map((t, i) => (
                        <span key={i} className="px-2 py-1 bg-[#050816] border border-white/5 rounded text-[10px] text-gray-400 font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                    
                    <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                      <div className="text-sm font-semibold text-emerald-400">
                        {item.results}
                      </div>
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white group-hover:bg-purple-500 group-hover:text-white transition-colors">
                        <svg className="w-4 h-4 -rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
