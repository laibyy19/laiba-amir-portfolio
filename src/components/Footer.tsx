import React from 'react';
import { Mail, ArrowUp, Terminal, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <footer id="main-footer" className="bg-[#070a12] border-t border-slate-800/80 py-16 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Col 1: Brand & Role */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold font-display text-base">
                <span>LA</span>
              </div>
              <div>
                <span className="font-display font-bold text-lg text-slate-100 block">
                  {PERSONAL_INFO.name}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                  <Terminal className="w-3 h-3 text-cyan-400/80" />
                  {PERSONAL_INFO.title}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              Building responsive, modern, and high-performance websites for international businesses and entrepreneurs with AI-assisted precision.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono">
              Quick Navigation
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
              <button
                onClick={() => scrollToSection('home')}
                className="text-left text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-left text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-left text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="text-left text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection('process')}
                className="text-left text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                Process
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-left text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Col 3: Direct Email */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono">
              Inquiries
            </div>
            <a
              id="footer-email-link"
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-cyan-400 hover:text-cyan-300 transition-colors font-mono break-all"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>{PERSONAL_INFO.email}</span>
            </a>
            <p className="text-xs text-slate-500">
              Available for freelance engagements & contract projects.
            </p>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Scroll to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 {PERSONAL_INFO.name}. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span>Built with React & Modern Web Standards</span>
            <button
              id="footer-scroll-to-top"
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              aria-label="Scroll back to top"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
