'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { companyInfo } from '@/lib/constants';
import TextReveal from './TextReveal';

export default function ContactSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [formData, setFormData] = useState({ name: '', company: '', phone: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Constrói a mensagem para o WhatsApp
    const text = `*ALAN TURING OS - PROTOCOLO DE INICIAÇÃO*\n[Abertura de Chamado Enterprise]\n\n*Credenciais do Requerente:*\n• Nome: ${formData.name}\n• Corporação: ${formData.company}\n• Contato Direto: ${formData.phone}\n• E-mail: ${formData.email}\n\n*Escopo Técnico da Demanda:*\n"${formData.message}"\n\n_Solicito a alocação de um arquiteto de soluções para avaliação de viabilidade técnica e implementação de infraestrutura._`;
    
    // Monta o link do WhatsApp
    const whatsappUrl = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(text)}`;
    
    // Simula um pequeno delay de processamento e redireciona
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      
      // Abre o WhatsApp numa nova aba
      window.open(whatsappUrl, '_blank');
      
      // Limpa o formulário
      setFormData({ name: '', company: '', phone: '', email: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }, 800);
  };

  const inputClasses = "w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 focus:bg-black/80 transition-all duration-300 text-sm";

  return (
    <section id="contato" className="section-padding bg-black relative border-t border-white/5 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
        <div className="text-center mb-12 md:mb-16 max-w-2xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-3"
          >
            Contato Enterprise
          </motion.h2>
          <div className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white flex flex-col items-center">
            <TextReveal text="Pronto para otimizar?" className="justify-center" delay={0.1} />
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-sm sm:text-base"
          >
            Fale com nossos engenheiros arquitetos.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-12 max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3 linear-card p-6 sm:p-8 md:p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} className={inputClasses} placeholder="Nome Completo" />
                </div>
                <div>
                  <input type="text" name="company" required value={formData.company} onChange={handleChange} className={inputClasses} placeholder="Sua Empresa" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className={inputClasses} placeholder="Telefone" />
                </div>
                <div>
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} className={inputClasses} placeholder="E-mail Corporativo" />
                </div>
              </div>
              <div>
                <textarea name="message" required rows={4} value={formData.message} onChange={handleChange} className={`${inputClasses} resize-none`} placeholder="Escopo do projeto..."></textarea>
              </div>
              <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-3 sm:py-4 text-sm font-semibold tracking-wide uppercase group">
                {isSubmitting ? 'Processando...' : 'Inicializar Protocolo'}
              </button>
              {submitStatus === 'success' && (
                <div className="p-3 bg-white/5 border border-green-500/30 text-green-400 text-xs sm:text-sm text-center rounded-lg">
                  Solicitação recebida. Um arquiteto entrará em contato em breve.
                </div>
              )}
            </form>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-2 flex flex-col gap-4 sm:gap-6"
          >
            <div className="linear-card p-6 sm:p-8 flex flex-col gap-2">
              <div className="text-xs text-gray-500 font-mono tracking-widest uppercase mb-2">Comunicação Direta</div>
              <a href={`mailto:${companyInfo.email}`} className="text-base sm:text-lg text-white hover:text-blue-400 transition-colors break-all">{companyInfo.email}</a>
              <a href={`tel:${companyInfo.phone.replace(/\D/g, '')}`} className="text-gray-400 hover:text-white transition-colors">{companyInfo.phone}</a>
            </div>

            <div className="linear-card p-6 sm:p-8 flex flex-col gap-2">
              <div className="text-xs text-gray-500 font-mono tracking-widest uppercase mb-2">Sede Global</div>
              <p className="text-gray-400 text-sm leading-relaxed">{companyInfo.address}</p>
            </div>
            
            <a href={`https://wa.me/${companyInfo.whatsapp}?text=*ALAN%20TURING%20OS%20-%20CONSULTORIA%20ENTERPRISE*%0A%0APrezados%2C%20acessei%20a%20plataforma%20institucional%20e%20tenho%20interesse%20em%20entender%20como%20a%20infraestrutura%20de%20agentes%20aut%C3%B4nomos%20e%20automa%C3%A7%C3%A3o%20de%20Intelig%C3%AAncia%20Artificial%20pode%20escalar%20as%20opera%C3%A7%C3%B5es%20da%20minha%20empresa.%0A%0AGostaria%20de%20agendar%20um%20alinhamento%20t%C3%A9cnico%20com%20um%20especialista.`} target="_blank" rel="noopener noreferrer" className="linear-card p-5 sm:p-6 flex items-center justify-between group cursor-pointer border-[#25D366]/20 hover:border-[#25D366]/50">
              <div>
                <div className="text-xs text-[#25D366] font-mono tracking-widest uppercase mb-1">Live Chat</div>
                <div className="text-white font-medium group-hover:text-[#25D366] transition-colors text-sm sm:text-base">WhatsApp Business</div>
              </div>
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366] group-hover:scale-110 transition-transform shrink-0">
                →
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
