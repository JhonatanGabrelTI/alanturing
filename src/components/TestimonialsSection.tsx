'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { testimonials } from '@/lib/constants';
import TextReveal from './TextReveal';

export default function TestimonialsSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <section id="depoimentos" className="section-padding bg-black relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 relative z-10" ref={ref}>
        <div className="text-center mb-12 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-3"
          >
            Avaliações
          </motion.h2>
          <div className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white flex flex-col items-center">
            <TextReveal text="Apoiado por líderes." className="justify-center" delay={0.1} />
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div 
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="linear-card p-6 sm:p-10 md:p-14 text-center"
              >
                <div className="text-blue-500 text-4xl sm:text-6xl font-serif mb-4 sm:mb-6 leading-none opacity-50">&quot;</div>
                
                <p className="text-base sm:text-xl md:text-3xl text-gray-200 font-medium mb-8 sm:mb-12 leading-relaxed tracking-tight">
                  {testimonials[activeIndex].text}
                </p>
                
                <div className="flex flex-col items-center justify-center gap-3">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-blue-900 to-black border border-white/10 flex items-center justify-center text-base sm:text-lg font-bold text-white shadow-lg">
                    {testimonials[activeIndex].name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm sm:text-base">{testimonials[activeIndex].name}</h4>
                    <p className="text-xs sm:text-sm text-gray-500 font-mono mt-1">{testimonials[activeIndex].role} @ <span className="text-blue-400">{testimonials[activeIndex].company}</span></p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-3 mt-6 sm:mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${activeIndex === index ? 'w-8 bg-blue-500' : 'w-2 bg-gray-700 hover:bg-gray-500'}`}
                  aria-label={`Ver depoimento ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
