'use client';

import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useCounter } from '@/hooks/useCounter';
import { stats } from '@/lib/constants';
import { Icons } from '@/components/Icons';

function StatCard({ stat, index }: { stat: any, index: number }) {
  const { count, ref: counterRef } = useCounter(stat.value, 2500, false);
  const { ref: viewRef, isVisible } = useScrollAnimation(0.5);
  const Icon = Icons[stat.icon as keyof typeof Icons];

  return (
    <motion.div
      ref={(el) => {
        // @ts-ignore
        viewRef.current = el;
        // @ts-ignore
        counterRef.current = el;
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="enterprise-card p-8 text-center"
    >
      <div className="flex justify-center text-gray-500 mb-4">
        <Icon className="w-6 h-6" />
      </div>
      
      <div className="flex items-baseline justify-center gap-1 mb-2">
        <span className="text-4xl md:text-5xl font-bold text-white tracking-tight">
          {count}
        </span>
        <span className="text-2xl font-semibold text-gray-400">{stat.suffix}</span>
      </div>
      
      <p className="text-gray-500 font-medium text-sm">
        {stat.label}
      </p>
    </motion.div>
  );
}

export default function ResultsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="resultados" className="py-24 bg-[#000] border-t border-[#222]">
      <div className="w-full mx-auto px-6 max-w-7xl" ref={ref}>
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold tracking-wider text-gray-500 uppercase mb-3"
          >
            Métricas de Sucesso
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-white tracking-tight"
          >
            Resultados tangíveis em escala.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
