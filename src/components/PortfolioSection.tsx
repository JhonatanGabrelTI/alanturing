'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { portfolioCategories, portfolioItems } from '@/lib/constants';
import TextReveal from './TextReveal';

export default function PortfolioSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  const filteredItems = activeFilter === 'Todos' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <section id="portfolio" className="section-padding bg-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[800px] h-[400px] md:h-[800px] orb-purple blur-[100px] md:blur-[150px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 relative z-10" ref={ref}>
        <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold tracking-wider text-purple-400 uppercase mb-3"
          >
            Nosso Portfólio
          </motion.h2>
          <div className="text-3xl md:text-5xl font-bold tracking-tight flex flex-col items-center">
            <TextReveal text="Casos de sucesso reais." className="justify-center text-white" delay={0.1} />
          </div>
        </div>

        {/* Filters - horizontal scroll on mobile */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-3 mb-12 md:mb-16 overflow-x-auto pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide"
        >
          {portfolioCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`btn-secondary !py-2 !px-5 text-sm whitespace-nowrap flex-shrink-0 ${
                activeFilter === category 
                  ? 'border-blue-500/50 text-white bg-white/5' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="linear-card overflow-hidden group cursor-pointer"
                onClick={() => setSelectedProject(item)}
              >
                {/* Image Placeholder */}
                <div className="h-44 sm:h-56 bg-black/50 relative overflow-hidden flex items-end justify-center border-b border-white/5 pt-6 px-6 sm:pt-8 sm:px-8 group-hover:bg-white/[0.02] transition-colors duration-500">
                  <span className="absolute top-3 right-3 px-2.5 py-1 bg-black/80 backdrop-blur-md rounded-full text-[10px] sm:text-xs text-blue-400 font-medium border border-blue-500/20 z-20">
                    {item.category}
                  </span>

                  <div className="w-full h-full bg-black border border-white/10 rounded-t-xl shadow-2xl relative translate-y-4 group-hover:translate-y-2 transition-transform duration-500 flex items-center justify-center overflow-hidden">
                    <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${item.gradient} group-hover:opacity-30 transition-opacity duration-500`}></div>
                    <span className="text-gray-500 font-mono text-xs opacity-50 group-hover:opacity-100 transition-opacity z-10 relative">
                      PROJECT_{item.id}
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-8">
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3 group-hover:text-blue-400 transition-colors">{item.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 sm:mb-6 line-clamp-2 leading-relaxed">{item.description}</p>
                  
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                    {item.tech.slice(0, 3).map((t, i) => (
                      <span key={i} className="text-[10px] sm:text-xs px-2 sm:px-2.5 py-1 bg-white/5 rounded-md border border-white/5 text-gray-300">
                        {t}
                      </span>
                    ))}
                    {item.tech.length > 3 && <span className="text-[10px] sm:text-xs px-2 py-1 text-gray-500">+{item.tech.length - 3}</span>}
                  </div>

                  <div className="pt-4 sm:pt-6 border-t border-white/5 flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-semibold text-blue-400">
                      {item.results}
                    </span>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 group-hover:text-blue-400 transition-colors transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="bg-[#0A0A0A] border border-white/10 rounded-t-2xl sm:rounded-2xl w-full sm:max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all z-20"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="p-6 sm:p-10 pb-4 sm:pb-6 border-b border-white/5 relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-gradient-to-br ${selectedProject.gradient} opacity-10 blur-[80px]`}></div>
                <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-blue-400 font-medium border border-blue-500/20 mb-4 sm:mb-6 inline-block relative z-10">
                  {selectedProject.category}
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white relative z-10">{selectedProject.title}</h2>
              </div>

              <div className="p-6 sm:p-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-10">
                  <div className="md:col-span-2 space-y-6 sm:space-y-8">
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4">Sobre o Projeto</h3>
                      <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{selectedProject.description}</p>
                    </div>
                    
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4">O Desafio</h3>
                      <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                        O cliente precisava modernizar sua operação e automatizar processos críticos que estavam gerando gargalos, perda de vendas e alto custo operacional.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 sm:space-y-6">
                    <div className="linear-card !p-5 sm:!p-6">
                      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 sm:mb-4">Tecnologias</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tech.map((t: string, i: number) => (
                          <span key={i} className="text-xs px-3 py-1.5 bg-white/5 text-gray-300 rounded-md border border-white/5">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="linear-card !p-5 sm:!p-6 relative overflow-hidden group">
                      <div className={`absolute inset-0 bg-gradient-to-br ${selectedProject.gradient} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
                      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 sm:mb-3 relative z-10">Resultados</h4>
                      <p className="text-lg sm:text-xl font-bold text-white relative z-10">
                        {selectedProject.results}
                      </p>
                    </div>

                    <a href="#contato" onClick={() => setSelectedProject(null)} className="btn-primary w-full text-center block py-3 sm:py-4">
                      Quero um projeto assim
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
