'use client';

import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { teamMembers } from '@/lib/constants';
import TextReveal from './TextReveal';

export default function TeamSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="equipe" className="section-padding bg-[#050505] relative overflow-hidden">
      <div className="absolute left-1/2 -top-1/2 w-[400px] md:w-[800px] h-[400px] md:h-[800px] -translate-x-1/2 orb-blue blur-[100px] md:blur-[150px] opacity-20 pointer-events-none"></div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
        <div className="text-center mb-12 md:mb-16 max-w-2xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-3"
          >
            Liderança
          </motion.h2>
          <div className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white flex flex-col items-center">
            <TextReveal text="Engenharia de elite" className="justify-center" delay={0.1} />
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-sm sm:text-base"
          >
            Mentes focadas em solucionar problemas complexos de infraestrutura.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7, delay: 0.1 * index, ease: [0.16, 1, 0.3, 1] }}
              className="linear-card group"
            >
              <div className="p-5 sm:p-6">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-black to-gray-800 border border-white/10 flex items-center justify-center text-lg sm:text-xl font-bold text-white mb-5 sm:mb-6 group-hover:border-blue-500/50 transition-colors">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-1">{member.name}</h3>
                <p className="text-xs font-mono text-blue-400 mb-3 sm:mb-4">{member.role}</p>
                <p className="text-xs sm:text-sm text-gray-500 line-clamp-3 mb-5 sm:mb-6">{member.bio}</p>
                
                <div className="flex gap-3 pt-3 sm:pt-4 border-t border-white/5">
                  {member.phone && (
                    <a href={`https://wa.me/55${member.phone}?text=*ALAN%20TURING%20OS%20-%20CONSULTORIA%20DIRETA*%0A%0AOl%C3%A1%2C%20${member.name}.%20Acessei%20o%20portal%20institucional%20e%20estou%20buscando%20elevar%20o%20patamar%20tecnol%C3%B3gico%20da%20minha%20opera%C3%A7%C3%A3o.%0A%0AGostaria%20de%20discutir%20possibilidades%20de%20arquitetura%20e%20automa%C3%A7%C3%A3o%20com%20voc%C3%AA.`} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-green-500 transition-colors" title="WhatsApp">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                    </a>
                  )}
                  <a href={member.linkedin} className="text-gray-600 hover:text-blue-500 transition-colors"><i className="fab fa-linkedin"></i></a>
                  <a href={member.github} className="text-gray-600 hover:text-white transition-colors"><i className="fab fa-github"></i></a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
