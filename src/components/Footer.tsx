'use client';

import { companyInfo, navLinks, services } from '@/lib/constants';
import { Icons } from '@/components/Icons';

export default function Footer() {
  return (
    <footer className="bg-[#030712] pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-2 group inline-block">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">AT</div>
              <span className="text-xl font-bold tracking-tight text-white">
                Alan<span className="text-blue-400">Turing</span>
              </span>
            </a>
            <p className="text-gray-400 leading-relaxed text-sm">
              {companyInfo.tagline}. Transformamos processos complexos em soluções simples e automatizadas para escalar o seu negócio.
            </p>
            <div className="flex gap-4">
              {[
                { icon: 'instagram', link: companyInfo.social.instagram },
                { icon: 'linkedin-in', link: companyInfo.social.linkedin },
                { icon: 'youtube', link: companyInfo.social.youtube }
              ].map((social, i) => (
                <a key={i} href={social.link} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-500/20 hover:border-blue-500/30 transition-all">
                  <i className={`fab fa-${social.icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Links Rápidos</h4>
            <ul className="space-y-3">
              {navLinks.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-gray-400 hover:text-blue-400 transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-gray-600 group-hover:bg-blue-400 transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Serviços */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Nossos Serviços</h4>
            <ul className="space-y-3">
              {services.map((service, i) => (
                <li key={i}>
                  <a href="#servicos" className="text-gray-400 hover:text-blue-400 transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-gray-600 group-hover:bg-blue-400 transition-colors" />
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Icons.Location className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">{companyInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Icons.Phone className="w-5 h-5 text-blue-400 shrink-0" />
                <span className="text-gray-400 text-sm">{companyInfo.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Icons.Mail className="w-5 h-5 text-blue-400 shrink-0" />
                <span className="text-gray-400 text-sm">{companyInfo.email}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Alan Turing. Todos os direitos reservados.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-2">
            Feito com <span className="text-red-500">❤️</span> e Inteligência Artificial
          </p>
        </div>
      </div>
    </footer>
  );
}
