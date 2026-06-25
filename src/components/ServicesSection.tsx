'use client';

import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { services } from '@/lib/constants';
import { Icons } from '@/components/Icons';
import TextReveal from './TextReveal';

export default function ServicesSection() {
  const { ref, isVisible } = useScrollAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const }
    },
  };

  return (
    <section id="servicos" className="section-padding bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
      <div className="absolute top-1/4 left-0 w-48 md:w-96 h-48 md:h-96 orb-blue blur-[80px] md:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-48 md:w-96 h-48 md:h-96 orb-purple blur-[80px] md:blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 relative z-10" ref={ref}>
        <div className="mb-12 md:mb-16 max-w-2xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-3"
          >
            Nossos Serviços
          </motion.h2>
          <div className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            <TextReveal text="Soluções completas de IA" className="justify-start text-white" delay={0.1} />
            <TextReveal text="para escalar suas operações." className="justify-start gradient-text-primary" delay={0.2} />
          </div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {services.map((service, index) => {
            const Icon = Icons[service.icon as keyof typeof Icons];
            return (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className="linear-card p-6 sm:p-8 md:p-10 flex flex-col group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/5 flex items-center justify-center text-blue-400 mb-6 sm:mb-8 border border-white/5 group-hover:scale-110 group-hover:border-blue-500/30 transition-all duration-300">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-white mb-3 sm:mb-4 group-hover:text-blue-400 transition-colors">{service.title}</h3>
                <p className="text-gray-400 text-sm mb-6 sm:mb-8 flex-grow leading-relaxed">{service.description}</p>

                <ul className="space-y-2 sm:space-y-3 mt-auto pt-4 sm:pt-6 border-t border-white/5">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-gray-300">
                      <Icons.Check className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
