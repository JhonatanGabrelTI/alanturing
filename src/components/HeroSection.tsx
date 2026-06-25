'use client';

import { motion } from 'framer-motion';
import TextReveal from './TextReveal';

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 md:pt-32 pb-16 md:pb-20 overflow-hidden bg-black">
      {/* Deep Background Orbs - smaller on mobile to avoid overflow */}
      <div className="absolute top-1/4 -left-1/4 w-[400px] md:w-[800px] h-[400px] md:h-[800px] orb-purple rounded-full blur-[80px] md:blur-[120px] opacity-60 mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] orb-blue rounded-full blur-[60px] md:blur-[100px] opacity-50 mix-blend-screen pointer-events-none"></div>
      
      {/* Super subtle background grid */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.04] pointer-events-none" style={{ maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)', WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)' }}></div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        
        {/* Left Content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-gray-300 mb-6 md:mb-8 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Alan Turing OS 2.0 Lançado
          </motion.div>

          <div className="text-3xl sm:text-4xl md:text-5xl lg:text-[4.5rem] font-bold tracking-tight leading-[1.1] text-white mb-5 md:mb-6">
            <TextReveal text="Inteligência" className="justify-center lg:justify-start" delay={0.1} />
            <TextReveal text="Artificial que" className="justify-center lg:justify-start" delay={0.2} />
            <div className="flex flex-wrap justify-center lg:justify-start">
              <TextReveal text="escala" className="justify-center lg:justify-start gradient-text-primary mr-[0.25em]" delay={0.3} />
              <TextReveal text="sua visão." className="justify-center lg:justify-start" delay={0.3} />
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed max-w-lg mb-8 md:mb-10"
          >
            A infraestrutura definitiva para empresas que exigem automação absoluta. Agentes autônomos, sistemas cognitivos e plataformas de alta conversão.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto"
          >
            <a href="#contato" className="btn-primary w-full sm:w-auto shadow-[0_0_24px_rgba(255,255,255,0.1)]">
              Iniciar Deploy
              <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <a href="#servicos" className="btn-secondary w-full sm:w-auto group">
              Explorar Documentação
            </a>
          </motion.div>
        </div>

        {/* Right Content - Futuristic Dashboard */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotateY: 10 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden lg:block"
        >
          {/* Main Dashboard Card */}
          <div className="linear-card w-full aspect-[4/3] p-1 flex flex-col transform rotate-[-2deg] hover:rotate-0 transition-transform duration-700 ease-out">
            {/* Header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-black/40">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="mx-auto text-[10px] font-mono text-gray-500 tracking-wider">turing-agent-core.ts</div>
            </div>
            
            {/* Body */}
            <div className="flex-1 p-6 flex flex-col gap-4 font-mono text-xs text-gray-400 bg-black/20">
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <span className="text-gray-300">System Status</span>
                <span className="text-green-400">● Optimal</span>
              </div>
              
              <div className="flex gap-4">
                {/* Chart Mock */}
                <div className="flex-1 linear-card bg-black/40 p-4 rounded-lg border border-white/5">
                  <div className="text-[10px] text-gray-500 mb-4">Neural Network Load</div>
                  <div className="flex items-end gap-2 h-16">
                    {[40, 70, 45, 90, 65, 80, 50, 100].map((h, i) => (
                      <motion.div 
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 1.5, delay: 0.8 + (i * 0.1), ease: "easeOut" }}
                        className="flex-1 bg-gradient-to-t from-[#0066FF] to-[#00FFFF] rounded-sm opacity-80"
                      ></motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Terminal Lines */}
              <div className="mt-2 space-y-2 text-[11px]">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="text-blue-400">&gt; Initializing Alan Turing AI Engine...</motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} className="text-gray-300">&gt; Loading NLP models: [OK]</motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1 }} className="text-gray-300">&gt; Establishing WhatsApp Gateway: [OK]</motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4 }} className="text-[#00FFFF]">&gt; System ready for enterprise deployment.</motion.div>
              </div>
            </div>
          </div>

          {/* Floating UI Elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 -top-4 linear-card p-4 flex items-center gap-4 bg-black/60 backdrop-blur-2xl"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#8A2BE2] to-[#0066FF] flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <div className="text-xs text-gray-400">Velocidade</div>
              <div className="text-sm font-bold text-white">+340%</div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
