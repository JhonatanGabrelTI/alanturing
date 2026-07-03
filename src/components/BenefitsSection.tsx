'use client';

import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Icons } from '@/components/Icons';

const benefits = [
  { icon: 'TrendingUp', title: 'Maior Produtividade', desc: 'Sua equipe focada no que importa, enquanto robôs fazem o trabalho repetitivo.' },
  { icon: 'Clock', title: 'Atendimento 24/7', desc: 'Nunca mais perca uma venda. Seus clientes atendidos a qualquer hora do dia ou da noite.' },
  { icon: 'DollarSign', title: 'Redução de Custos', desc: 'Diminua custos operacionais e aumente sua margem de lucro rapidamente.' },
  { icon: 'Zap', title: 'Economia de Tempo', desc: 'Processos que levavam horas agora resolvidos em poucos segundos.' },
  { icon: 'Layers', title: 'Escalabilidade', desc: 'Cresça sua operação sem precisar aumentar sua equipe na mesma proporção.' },
  { icon: 'Brain', title: 'IA Personalizada', desc: 'Soluções treinadas especificamente com os dados e regras do seu negócio.' },
];

// Adicionando icones que faltavam para esta seção
const ExtraIcons = {
  Clock: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  DollarSign: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  Zap: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Layers: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/></svg>,
};

export default function BenefitsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-[#0D1224] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 relative z-10" ref={ref}>
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
                Por que escolher a <span className="gradient-text-purple">Alan Turing?</span>
              </h2>
              <p className="text-gray-400 mb-8 text-lg">
                Nossas soluções não são apenas tecnológicas. Elas são desenhadas para resolver dores reais do seu negócio e trazer resultados imediatos.
              </p>
              <a href="#contato" className="btn-secondary hidden lg:inline-flex">
                Falar com Especialista
              </a>
            </motion.div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {benefits.map((benefit, index) => {
              const Icon = Icons[benefit.icon as keyof typeof Icons] || ExtraIcons[benefit.icon as keyof typeof ExtraIcons];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                  className="card-glass p-6 group hover:border-purple-500/30"
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 group-hover:bg-purple-500/20 transition-colors">
                      {Icon && <Icon className="w-5 h-5" />}
                    </div>
                    <h3 className="text-lg font-semibold text-white">{benefit.title}</h3>
                  </div>
                  <p className="text-sm text-gray-400">{benefit.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
