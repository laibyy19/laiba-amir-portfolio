import React from 'react';
import { 
  Sparkles, 
  Search, 
  Layout, 
  Code2, 
  Rocket, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';
import { PROCESS_STEPS } from '../data/portfolioData';

interface ProcessProps {
  onContactClick: () => void;
}

export const Process: React.FC<ProcessProps> = ({ onContactClick }) => {
  const getStepIcon = (num: string) => {
    switch (num) {
      case '01':
        return <Search className="w-5 h-5" />;
      case '02':
        return <Layout className="w-5 h-5" />;
      case '03':
        return <Code2 className="w-5 h-5" />;
      case '04':
        return <Rocket className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="process" className="py-24 bg-[#090d16] border-t border-slate-800/80 relative">
      {/* Ambient glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-600/5 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Workflow & Methodology</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            How I Work
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mt-2">
            A transparent, structured 4-step workflow from initial requirements discovery to live client deployment.
          </p>
        </div>

        {/* 4 Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.number}
              id={`process-step-${step.number}`}
              className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6 sm:p-7 flex flex-col justify-between hover:border-cyan-500/40 hover:bg-slate-900/80 transition-all duration-300 group hover:shadow-xl hover:shadow-cyan-950/20 relative"
            >
              {/* Step Number & Icon */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/60 text-cyan-400 flex items-center justify-center group-hover:bg-cyan-500/20 group-hover:border-cyan-500/40 group-hover:text-cyan-300 transition-all duration-300">
                    {getStepIcon(step.number)}
                  </div>
                  <span className="font-mono text-xl font-extrabold text-slate-500/50 group-hover:text-cyan-400/80 transition-colors">
                    {step.number}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-xl text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  {step.description}
                </p>
              </div>

              {/* Deliverables note */}
              <div className="pt-4 border-t border-slate-800/80 mt-4">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                  Deliverable:
                </div>
                <div className="text-xs text-slate-400 leading-snug">
                  {step.deliverables}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick CTA Banner */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900 border border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-display font-bold text-lg text-white mb-1">
              Have questions about how your project would proceed?
            </h4>
            <p className="text-xs sm:text-sm text-slate-400">
              I can walk you through the estimated timeline, milestones, and deliverables before you commit.
            </p>
          </div>
          <button
            onClick={onContactClick}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/30 hover:border-cyan-400 transition-all cursor-pointer"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
