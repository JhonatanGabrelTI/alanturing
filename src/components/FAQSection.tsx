'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { faqItems } from '@/lib/constants';
import TextReveal from './TextReveal';

export default function FAQSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-[#000000] border-t border-white/5 overflow-hidden">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6" ref={ref}>
        <div className="text-center mb-12 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-3"
          >
            Base de Conhecimento
          </motion.h2>
          <div className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white flex flex-col items-center">
            <TextReveal text="Perguntas Frequentes" className="justify-center" delay={0.1} />
          </div>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className={`linear-card overflow-hidden transition-all duration-300 ${openIndex === index ? 'border-blue-500/30 bg-white/[0.02]' : ''}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left gap-4"
              >
                <span className={`font-semibold text-sm sm:text-base transition-colors ${openIndex === index ? 'text-white' : 'text-gray-300'}`}>
                  {item.question}
                </span>
                <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all shrink-0 ${openIndex === index ? 'border-blue-500 text-blue-500 rotate-180' : 'border-gray-600 text-gray-500'}`}>
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-gray-400 text-xs sm:text-sm leading-relaxed border-t border-white/5 pt-3 sm:pt-4">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
