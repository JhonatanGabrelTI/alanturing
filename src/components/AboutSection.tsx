'use client';

import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import TextReveal from './TextReveal';

export default function AboutSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="sobre" className="section-padding bg-black relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] orb-blue blur-[80px] md:blur-[120px] opacity-30 mix-blend-screen pointer-events-none"></div>
      
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          
          <div className="space-y-6 sm:space-y-8">
            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5 }}
                className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-3"
              >
                Sobre a Alan Turing
              </motion.h2>
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-5 sm:mb-6 text-white">
                <TextReveal text="Arquitetando o futuro" delay={0.1} />
                <TextReveal text="da automação." className="gradient-text-primary" delay={0.2} />
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-gray-400 space-y-4 text-sm sm:text-base leading-relaxed"
            >
              <p>
                Nascemos da crença de que processos repetitivos não devem limitar o potencial humano. Desenvolvemos ecossistemas de software impulsionados por Inteligência Artificial para operar infraestruturas corporativas complexas.
              </p>
              <p>
                Não entregamos apenas código; projetamos agentes autônomos e painéis de controle precisos que reduzem fricção e maximizam rentabilidade matemática.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-2 gap-3 sm:gap-4 pt-2 sm:pt-4"
            >
              <div className="linear-card p-4 flex flex-col justify-center">
                <div className="text-xl sm:text-2xl font-bold text-white mb-1">99.9%</div>
                <div className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider">Uptime Garantido</div>
              </div>
              <div className="linear-card p-4 flex flex-col justify-center">
                <div className="text-xl sm:text-2xl font-bold text-white mb-1">&lt; 50ms</div>
                <div className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider">Latência Média</div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[300px] sm:h-[400px] lg:h-[600px] w-full linear-card flex items-center justify-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10"></div>
            
            <div className="relative z-10 w-2/3 sm:w-3/4 aspect-square rounded-full border border-white/5 flex items-center justify-center" style={{ animation: 'spin 60s linear infinite' }}>
              <div className="w-2/3 aspect-square rounded-full border border-blue-500/20 flex items-center justify-center">
                <div className="w-1/3 aspect-square rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 blur-xl opacity-50"></div>
              </div>
            </div>
            
            <div className="absolute z-20 glass-panel px-4 sm:px-6 py-3 sm:py-4 rounded-xl border border-white/10 shadow-2xl backdrop-blur-2xl">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                <div className="text-xs sm:text-sm font-mono text-white tracking-widest">TURING.CORE // ACTIVE</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
