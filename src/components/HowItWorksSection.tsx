'use client';

import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { processSteps } from '@/lib/constants';
import { Icons } from '@/components/Icons';

export default function HowItWorksSection() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="como-funciona" className="section-padding bg-[#0A0A0A] border-t border-[#222]">
      <div className="w-full mx-auto px-6 max-w-7xl" ref={ref}>
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold tracking-wider text-gray-500 uppercase mb-3"
          >
            Metodologia
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-white tracking-tight"
          >
            Processo de Integração
          </motion.p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Central Line - Desktop only */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-[#222] -translate-x-1/2">
            <motion.div 
              initial={{ height: 0 }}
              animate={isVisible ? { height: '100%' } : { height: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="w-full bg-white"
            ></motion.div>
          </div>

          {/* Mobile Line */}
          <div className="md:hidden absolute left-8 top-0 bottom-0 w-px bg-[#222]">
            <motion.div 
              initial={{ height: 0 }}
              animate={isVisible ? { height: '100%' } : { height: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="w-full bg-white"
            ></motion.div>
          </div>

          <div className="space-y-8 relative">
            {processSteps.map((step, index) => {
              const isEven = index % 2 === 0;
              const Icon = Icons[step.icon as keyof typeof Icons];
              
              return (
                <div key={index} className="relative flex items-center md:justify-between w-full">
                  
                  {/* Left spacer for odd items on desktop */}
                  <div className={`hidden md:block w-[45%] ${isEven ? 'order-1' : 'order-3'}`}>
                    {isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5 }}
                        className="enterprise-card p-6 text-right"
                      >
                        <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                      </motion.div>
                    )}
                  </div>

                  {/* Center Node */}
                  <div className="absolute left-8 md:static md:left-auto md:order-2 flex justify-center items-center z-10 w-12 -translate-x-1/2 md:translate-x-0">
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                      className="w-10 h-10 rounded-full bg-black border-2 border-[#333] flex items-center justify-center text-sm font-medium text-gray-400"
                    >
                      {step.step}
                    </motion.div>
                  </div>

                  {/* Right spacer for even items on desktop */}
                  <div className={`w-full pl-20 md:pl-0 md:w-[45%] ${isEven ? 'order-3' : 'order-1'}`}>
                    {(!isEven || typeof window !== 'undefined' && window.innerWidth < 768) && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5 }}
                        className="enterprise-card p-6 text-left"
                      >
                        <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                      </motion.div>
                    )}
                  </div>
                  
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
