'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { companyInfo, navLinks, services } from '@/lib/constants';
import { Icons } from '@/components/Icons';

export default function Footer() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-[#050505] pt-16 sm:pt-20 pb-8 sm:pb-10 border-t border-white/5 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
          
          {/* Brand - full width on mobile */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1 space-y-4 sm:space-y-6">
            <a href="#" className="flex items-center gap-2 group inline-block">
              <span className="text-xl font-bold tracking-tight gradient-text">
                Alan<span className="font-light">Turing</span>
              </span>
            </a>
            <p className="text-gray-400 leading-relaxed text-xs sm:text-sm max-w-xs">
              {companyInfo.tagline}. Transformamos processos complexos em soluções simples e automatizadas para escalar o seu negócio.
            </p>
            <div className="flex gap-3 sm:gap-4">
              <a href={companyInfo.social.instagram} className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                <i className="fab fa-instagram"></i>
              </a>
              <a href={companyInfo.social.linkedin} className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href={companyInfo.social.youtube} className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="text-white font-semibold mb-4 sm:mb-6 text-xs sm:text-sm uppercase tracking-wider">Links Rápidos</h4>
            <ul className="space-y-2 sm:space-y-3">
              {navLinks.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Serviços */}
          <div>
            <h4 className="text-white font-semibold mb-4 sm:mb-6 text-xs sm:text-sm uppercase tracking-wider">Serviços</h4>
            <ul className="space-y-2 sm:space-y-3">
              {services.map((service, i) => (
                <li key={i}>
                  <a href="#servicos" className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div className="col-span-2 sm:col-span-1">
            <h4 className="text-white font-semibold mb-4 sm:mb-6 text-xs sm:text-sm uppercase tracking-wider">Contato</h4>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-center gap-3">
                <Icons.Mail className="w-4 h-4 text-gray-500 shrink-0" />
                <span className="text-gray-400 text-xs sm:text-sm break-all">{companyInfo.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <Icons.Phone className="w-4 h-4 text-gray-500 shrink-0" />
                <span className="text-gray-400 text-xs sm:text-sm">{companyInfo.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <Icons.Location className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                <span className="text-gray-400 text-xs sm:text-sm">{companyInfo.address}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-gray-500 text-xs sm:text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Alan Turing. Todos os direitos reservados.
          </p>
          <p className="text-gray-500 text-xs sm:text-sm">
            Engenharia de Software & Inteligência Artificial
          </p>
        </div>
      </div>

      {/* Back to top button */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 w-10 h-10 rounded-full glass-nav border border-white/10 text-white flex items-center justify-center hover:bg-white/10 transition-colors"
            aria-label="Voltar ao topo"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
