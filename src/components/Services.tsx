import React from 'react';
import { 
  Briefcase, 
  UtensilsCrossed, 
  ShoppingBag, 
  Globe, 
  Wrench, 
  Check, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { ServiceItem } from '../types';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Briefcase':
        return <Briefcase className="w-5 h-5" />;
      case 'UtensilsCrossed':
        return <UtensilsCrossed className="w-5 h-5" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-5 h-5" />;
      case 'Globe':
        return <Globe className="w-5 h-5" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5" />;
      default:
        return <Briefcase className="w-5 h-5" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#090d16] border-t border-slate-800/80 relative">
      {/* Ambient decorative glow */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Service Offerings</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            What I Can Build
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mt-2">
            Tailored website solutions designed for business growth, mobile responsiveness, and streamlined customer experiences.
          </p>
        </div>

        {/* Services Grid (5 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const isFeatured = index === 0; // Highlight the main Business Websites or make all equally balanced
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className={`rounded-2xl bg-slate-900/50 border border-slate-800 p-6 sm:p-7 flex flex-col justify-between hover:border-cyan-500/40 hover:bg-slate-900/80 transition-all duration-300 group hover:shadow-xl hover:shadow-cyan-950/20 ${
                  index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  {/* Icon & Index */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/60 text-cyan-400 flex items-center justify-center group-hover:bg-cyan-500/20 group-hover:border-cyan-500/40 group-hover:text-cyan-300 transition-all duration-300">
                      {getIcon(service.iconName)}
                    </div>
                    <span className="font-mono text-xs text-slate-500 font-semibold">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Title & Short Desc */}
                  <h3 className="font-display font-bold text-xl text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-300 text-sm font-medium leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>
                  <p className="text-slate-400 text-xs leading-relaxed mb-6">
                    {service.fullDesc}
                  </p>

                  {/* Key Deliverables */}
                  <div className="space-y-2 pt-4 border-t border-slate-800/80 mb-6">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                      Included Deliverables:
                    </div>
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer: Action */}
                <div className="pt-4 border-t border-slate-800/60">
                  <button
                    onClick={() => onSelectService(service.title)}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:border-cyan-500/40 hover:bg-slate-900 transition-all cursor-pointer group/btn"
                  >
                    <span>Request this service</span>
                    <ArrowRight className="w-3.5 h-3.5 text-cyan-400 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
