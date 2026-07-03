'use client';

import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useCounter } from '@/hooks/useCounter';
import { stats } from '@/lib/constants';
import { Icons } from '@/components/Icons';

export default function ResultsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="resultados" className="py-20 bg-[#050816] relative overflow-hidden border-y border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1224] to-transparent opacity-50" />
      
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 relative z-10" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {stats.map((stat, index) => {
            const { count } = useCounter(isVisible ? stat.value : 0, 2000, false);
            const Icon = Icons[stat.icon as keyof typeof Icons];
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card-glass p-6 sm:p-8 text-center group hover:border-blue-500/30"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                    {Icon && <Icon className="w-6 h-6" />}
                  </div>
                </div>
                
                <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-2 flex items-center justify-center">
                  <span>{stat.suffix === '+' && '+'}</span>
                  <span>{count}</span>
                  <span className="text-blue-500">{stat.suffix !== '+' && stat.suffix}</span>
                </div>
                
                <p className="text-xs sm:text-sm text-gray-400 uppercase tracking-widest font-medium">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
