import React from 'react';
import { 
  Sparkles, 
  Smartphone, 
  Zap, 
  Target, 
  MessageSquare, 
  CheckCircle2, 
  LifeBuoy 
} from 'lucide-react';
import { BENEFITS } from '../data/portfolioData';

export const WhyChooseMe: React.FC = () => {
  const getBenefitIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smartphone':
        return <Smartphone className="w-5 h-5" />;
      case 'Zap':
        return <Zap className="w-5 h-5" />;
      case 'Target':
        return <Target className="w-5 h-5" />;
      case 'MessageSquare':
        return <MessageSquare className="w-5 h-5" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-5 h-5" />;
      case 'LifeBuoy':
        return <LifeBuoy className="w-5 h-5" />;
      default:
        return <CheckCircle2 className="w-5 h-5" />;
    }
  };

  return (
    <section id="why-me" className="py-24 bg-[#0c121e] border-t border-slate-800/80 relative">
      {/* Subtle ambient accent */}
      <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-teal-500/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Value & Reliability</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Why Work With Me
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mt-2">
            Realistic, client-focused advantages that ensure your website is built efficiently, correctly, and on schedule.
          </p>
        </div>

        {/* 6 Realistic Benefit Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((benefit) => (
            <div
              key={benefit.id}
              id={`benefit-card-${benefit.id}`}
              className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6 sm:p-7 flex flex-col justify-start hover:border-slate-700 hover:bg-slate-900/80 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/60 text-cyan-400 flex items-center justify-center mb-5 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/40 group-hover:text-cyan-300 transition-all duration-300">
                {getBenefitIcon(benefit.iconName)}
              </div>

              <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-cyan-300 transition-colors">
                {benefit.title}
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
