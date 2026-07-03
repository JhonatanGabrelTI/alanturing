'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { companyInfo } from '@/lib/constants';
import { Icons } from '@/components/Icons';

export default function ContactSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [formData, setFormData] = useState({ name: '', company: '', phone: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const text = `*ALAN TURING OS - SOLICITAÇÃO DE ORÇAMENTO*%0A%0A*Nome:* ${formData.name}%0A*Empresa:* ${formData.company}%0A*Telefone:* ${formData.phone}%0A*E-mail:* ${formData.email}%0A%0A*Mensagem:* ${formData.message}`;
    const whatsappUrl = `https://wa.me/${companyInfo.whatsapp}?text=${text}`;
    
    setTimeout(() => {
      setIsSubmitting(false);
      window.open(whatsappUrl, '_blank');
    }, 800);
  };

  const inputClasses = "w-full bg-[#050816] border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all duration-300 text-sm";

  return (
    <section id="contato" className="section-padding bg-[#050816] relative overflow-hidden border-t border-white/5">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 relative z-10" ref={ref}>
        <div className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-sm font-semibold tracking-wider text-blue-400 uppercase mb-4"
          >
            Vamos conversar
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            Inicie sua <span className="gradient-text-blue">transformação digital</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left - Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="card-glass p-6 sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Nome Completo</label>
                    <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className={inputClasses} placeholder="Seu nome" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Sua Empresa</label>
                    <input type="text" required value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} className={inputClasses} placeholder="Nome da empresa" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Telefone / WhatsApp</label>
                    <input type="tel" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className={inputClasses} placeholder="(00) 00000-0000" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">E-mail Corporativo</label>
                    <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className={inputClasses} placeholder="voce@empresa.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Como podemos ajudar?</label>
                  <textarea required rows={4} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className={`${inputClasses} resize-none`} placeholder="Descreva brevemente seu desafio ou projeto..."></textarea>
                </div>
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-4 text-sm font-semibold tracking-wide uppercase">
                  {isSubmitting ? 'Processando...' : 'Solicitar Orçamento'}
                </button>
              </form>
            </div>
          </motion.div>

          {/* Right - Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="card-glass p-8 group">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                <Icons.Mail className="w-6 h-6" />
              </div>
              <h3 className="text-white font-bold mb-2">Fale Conosco</h3>
              <a href={`mailto:${companyInfo.email}`} className="text-gray-400 hover:text-blue-400 block mb-1 text-sm">{companyInfo.email}</a>
              <a href={`tel:${companyInfo.phone.replace(/\D/g, '')}`} className="text-gray-400 hover:text-blue-400 block text-sm">{companyInfo.phone}</a>
            </div>

            <div className="card-glass p-8 group">
              <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                <Icons.Location className="w-6 h-6" />
              </div>
              <h3 className="text-white font-bold mb-2">Sede</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{companyInfo.address}</p>
            </div>
            
            <a href={`https://wa.me/${companyInfo.whatsapp}`} target="_blank" rel="noopener noreferrer" className="card-glass p-8 flex items-center justify-between group cursor-pointer border-green-500/20 hover:border-green-500/50">
              <div>
                <div className="text-xs text-green-500 font-mono tracking-widest uppercase mb-1">Resposta rápida</div>
                <div className="text-white font-bold group-hover:text-green-400 transition-colors">WhatsApp Chat</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
                →
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
