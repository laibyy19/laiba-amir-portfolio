import React, { useState } from 'react';
import { 
  Code2, 
  Sparkles, 
  Terminal, 
  Server, 
  Globe, 
  Layers, 
  CheckCircle, 
  Cpu, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { PERSONAL_INFO, SKILL_CATEGORIES } from '../data/portfolioData';

interface AboutProps {
  onContactClick: () => void;
}

export const About: React.FC<AboutProps> = ({ onContactClick }) => {
  const [activeCategory, setActiveCategory] = useState<string>(SKILL_CATEGORIES[0].category);

  return (
    <section id="about" className="py-24 bg-[#0c121e] border-t border-slate-800/80 relative">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Developer Profile</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            About Me
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mt-2">
            Turning business requirements into clean, responsive, and reliable websites with modern AI-assisted workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Narrative Introduction */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-xl font-bold text-slate-100 flex items-center gap-2">
                <span>Building for the Modern Web</span>
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              </h3>
              
              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                {PERSONAL_INFO.aboutText.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Core Strengths Checklist */}
              <div className="pt-6 border-t border-slate-800/80 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                  Guiding Principles
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Clean, readable code</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle className="w-4 h-4 text-teal-400 shrink-0" />
                    <span>Responsive across all screens</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>Conversion-driven UX</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span>Efficient project turnaround</span>
                  </div>
                </div>
              </div>

              {/* Direct Action Link */}
              <div className="pt-4">
                <button
                  onClick={onContactClick}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 group cursor-pointer"
                >
                  <span>Discuss an international project with me</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Structured Skills Area */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-100">
                    Technical Toolkit
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Realistic technologies used to construct real-world websites.
                  </p>
                </div>
              </div>

              {/* Category Filter Tabs */}
              <div className="flex flex-wrap gap-1.5 p-1 bg-slate-950/80 rounded-xl border border-slate-800 mb-6">
                {SKILL_CATEGORIES.map((cat) => (
                  <button
                    key={cat.category}
                    onClick={() => setActiveCategory(cat.category)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${
                      activeCategory === cat.category
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-xs'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    {cat.category.split(' ')[0]}
                  </button>
                ))}
              </div>

              {/* Skills Grid for active category */}
              {SKILL_CATEGORIES.filter((cat) => cat.category === activeCategory).map((cat) => (
                <div key={cat.category} className="space-y-4">
                  <div className="text-xs text-slate-400 font-mono bg-slate-950/60 px-3 py-2 rounded-lg border border-slate-800/80">
                    {cat.description}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-slate-700 transition-all group"
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-display font-semibold text-slate-100 text-sm group-hover:text-cyan-300 transition-colors">
                            {skill.name}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                            {skill.level}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 leading-snug">
                          {skill.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* All Skills Summary Pills */}
              <div className="mt-8 pt-6 border-t border-slate-800/80">
                <div className="text-xs font-medium text-slate-400 mb-3">
                  Complete Tech Stack:
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "HTML",
                    "CSS",
                    "JavaScript",
                    "React",
                    "PHP",
                    "MySQL",
                    "WordPress",
                    "WooCommerce",
                    "Git & GitHub",
                    "AI-assisted development"
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-950 text-slate-300 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
