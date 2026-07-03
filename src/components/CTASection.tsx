'use client';

import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function CTASection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 relative overflow-hidden bg-[#0D1224] border-t border-white/5">
      {/* Dynamic Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-600/30 to-purple-600/30 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={isVisible ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="card-glass border-blue-500/30 p-10 sm:p-16 md:p-20 relative overflow-hidden"
        >
          {/* Decorative glows inside card */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 blur-[80px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 blur-[80px] rounded-full" />

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 relative z-10">
            Pronto para <span className="gradient-text-blue">automatizar</span> sua empresa?
          </h2>
          <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto relative z-10">
            Junte-se às empresas que já estão economizando tempo e faturando mais com nossas soluções de Inteligência Artificial.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <a href="#contato" className="btn-primary !px-10 !py-4 w-full sm:w-auto text-base">
              Solicitar orçamento agora
            </a>
            <a href={`https://wa.me/5543999285823`} target="_blank" rel="noopener noreferrer" className="btn-secondary !px-10 !py-4 w-full sm:w-auto text-base border-green-500/30 text-green-400 hover:bg-green-500/10 hover:border-green-500/50">
              Falar no WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
