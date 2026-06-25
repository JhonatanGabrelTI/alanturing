'use client';

import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { blogPosts } from '@/lib/constants';
import TextReveal from './TextReveal';

export default function BlogSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="blog" className="section-padding bg-[#050505] overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 md:mb-16 gap-4 sm:gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
              className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-3"
            >
              Changelog & Insights
            </motion.h2>
            <div className="text-3xl md:text-5xl font-bold tracking-tight text-white flex flex-col items-start">
              <TextReveal text="Novidades do ecossistema." delay={0.1} />
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="shrink-0"
          >
            <button className="btn-secondary group text-sm">
              Todos os Artigos
              <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7, delay: 0.1 * index, ease: [0.16, 1, 0.3, 1] }}
              className="linear-card group cursor-pointer flex flex-col h-full overflow-hidden"
            >
              <div className="h-36 sm:h-48 w-full bg-gradient-to-br from-black to-gray-900 relative overflow-hidden shrink-0">
                <div className="absolute inset-0 opacity-20 bg-[url('/grid.svg')] mix-blend-overlay"></div>
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                  <span className="px-2.5 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-[10px] sm:text-xs font-mono text-blue-400">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-4 sm:p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-gray-500 font-mono mb-3 sm:mb-4">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-700"></span>
                  <span>{post.readTime}</span>
                </div>
                
                <h3 className="text-base sm:text-xl font-bold text-white mb-2 sm:mb-3 group-hover:text-blue-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-400 text-xs sm:text-sm mb-4 sm:mb-6 flex-1 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="mt-auto pt-3 sm:pt-4 border-t border-white/5 flex items-center text-xs sm:text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                  Ler artigo completo <span className="ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">→</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
