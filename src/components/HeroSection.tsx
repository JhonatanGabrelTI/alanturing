'use client';

import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden" style={{ background: '#050816' }}>
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid" style={{ maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 100%)' }} />
      <div className="absolute top-1/4 -left-32 w-[500px] md:w-[800px] h-[500px] md:h-[800px] orb-purple rounded-full blur-[100px] opacity-70 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] md:w-[700px] h-[400px] md:h-[700px] orb-blue rounded-full blur-[100px] opacity-60 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] orb-cyan rounded-full blur-[120px] opacity-40 pointer-events-none" />

      {/* Mesh Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050816] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 text-sm font-medium text-blue-400 mb-8 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
            </span>
            Tecnologia que transforma negócios
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight leading-[1.08] text-white mb-6"
          >
            Transformamos empresas através da{' '}
            <span className="gradient-text-blue">Inteligência Artificial.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed max-w-xl mb-10"
          >
            Automações inteligentes, agentes de IA e chatbots para WhatsApp que ajudam sua empresa a vender mais, economizar tempo e escalar operações — 24 horas por dia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a href="#contato" className="btn-primary w-full sm:w-auto !py-4 !px-8 !text-base">
              Solicitar Orçamento
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </a>
            <a href="#portfolio" className="btn-secondary w-full sm:w-auto !py-4 !px-8 !text-base group">
              Conheça Nossos Projetos
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-12 pt-8 border-t border-white/5 w-full"
          >
            <p className="text-xs text-gray-500 uppercase tracking-widest font-medium mb-4">Tecnologias que utilizamos</p>
            <div className="flex flex-wrap items-center gap-6 text-gray-500">
              {['OpenAI', 'LangChain', 'Next.js', 'Python', 'WhatsApp API'].map((tech) => (
                <span key={tech} className="text-sm font-medium hover:text-gray-300 transition-colors cursor-default">{tech}</span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right - Futuristic Dashboard */}
        <motion.div
          initial={{ opacity: 0, x: 60, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden lg:flex items-center justify-center"
        >
          <div className="relative w-full max-w-lg">
            {/* Main Dashboard */}
            <div className="card-glass p-1 transform rotate-[-2deg] hover:rotate-0 transition-transform duration-700">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#0D1224]/60 rounded-t-[0.9rem]">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <div className="mx-auto text-[10px] font-mono text-gray-500 tracking-wider">turing-ai-dashboard</div>
              </div>
              <div className="p-6 space-y-4 bg-[#0D1224]/40 rounded-b-[0.9rem]">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-gray-400">System Status</span>
                  <span className="text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Online
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Conversões', value: '94.2%', color: 'text-blue-400' },
                    { label: 'Mensagens', value: '12.4k', color: 'text-purple-400' },
                    { label: 'Resposta', value: '0.3s', color: 'text-cyan-400' },
                  ].map((stat) => (
                    <div key={stat.label} className="card-glass !rounded-lg p-3 text-center">
                      <div className={`text-lg font-bold ${stat.color}`}>{stat.value}</div>
                      <div className="text-[10px] text-gray-500 mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="card-glass !rounded-lg p-4">
                  <div className="text-[10px] text-gray-500 mb-3 font-mono">Neural Processing Load</div>
                  <div className="flex items-end gap-1.5 h-12">
                    {[35, 55, 40, 75, 50, 85, 60, 95, 45, 70, 55, 80].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 1.2, delay: 0.8 + i * 0.06, ease: 'easeOut' }}
                        className="flex-1 bg-gradient-to-t from-blue-600 to-cyan-400 rounded-sm opacity-80"
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 font-mono text-[11px]">
                  {[
                    { text: '> Initializing AI Engine...', color: 'text-blue-400', delay: 1.4 },
                    { text: '> WhatsApp Gateway: [OK]', color: 'text-gray-300', delay: 1.7 },
                    { text: '> Enterprise deployment ready.', color: 'text-emerald-400', delay: 2.0 },
                  ].map((line) => (
                    <motion.div key={line.text} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: line.delay }} className={line.color}>
                      {line.text}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-6 -top-6 card-glass p-4 flex items-center gap-3 shadow-2xl"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <div>
                <div className="text-[10px] text-gray-500">Velocidade</div>
                <div className="text-sm font-bold text-white">+340%</div>
              </div>
            </motion.div>

            {/* Floating Card 2 */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -left-8 bottom-20 card-glass p-4 flex items-center gap-3 shadow-2xl"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <div>
                <div className="text-[10px] text-gray-500">Satisfação</div>
                <div className="text-sm font-bold text-white">98.7%</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
