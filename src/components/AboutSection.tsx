'use client';

import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function AboutSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="sobre" className="section-padding bg-[#0D1224] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 relative z-10" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-sm font-semibold tracking-wider text-purple-400 uppercase mb-4">
              A Empresa
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
              Nascemos para <span className="gradient-text-purple">descomplicar</span> a inteligência artificial.
            </h2>
            <div className="space-y-4 text-gray-400 text-lg">
              <p>
                A Alan Turing foi fundada com um propósito claro: democratizar o acesso à inteligência artificial e automação para empresas de todos os tamanhos.
              </p>
              <p>
                Acreditamos que a tecnologia deve trabalhar para as pessoas, e não o contrário. Por isso, desenvolvemos ecossistemas que assumem as tarefas repetitivas, permitindo que sua equipe foque no que realmente importa: estratégia, criatividade e relacionamento.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="border-l-2 border-purple-500 pl-4">
                <div className="text-3xl font-bold text-white mb-1">Missão</div>
                <div className="text-sm text-gray-500">Escalar negócios através da tecnologia autônoma.</div>
              </div>
              <div className="border-l-2 border-blue-500 pl-4">
                <div className="text-3xl font-bold text-white mb-1">Visão</div>
                <div className="text-sm text-gray-500">Ser a referência global em automações Enterprise.</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 blur-[60px] rounded-full" />
            <div className="card-glass p-8 relative overflow-hidden border-purple-500/20">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-blue-500" />
              
              <h3 className="text-xl font-bold text-white mb-6">Nossos Pilares Técnicos</h3>
              
              <div className="space-y-6">
                {[
                  { title: 'Excelência em Código', desc: 'Sistemas resilientes, tipados e escaláveis.' },
                  { title: 'Segurança by Design', desc: 'Dados criptografados e proteção total de ponta a ponta.' },
                  { title: 'Performance Extrema', desc: 'Latência mínima e processamento otimizado na borda.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-purple-500/20 group-hover:text-purple-400 transition-colors">
                      <svg className="w-5 h-5 text-gray-400 group-hover:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1 group-hover:text-purple-400 transition-colors">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
