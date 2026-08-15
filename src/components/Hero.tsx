import React, { useState } from 'react';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Sparkles, 
  Code2, 
  Layers, 
  CheckCircle, 
  Laptop, 
  Smartphone, 
  Eye, 
  Terminal, 
  Check
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onExploreProjects: () => void;
  onContactClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreProjects, onContactClick }) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'code' | 'speed'>('preview');
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-32 pb-20 flex flex-col justify-center overflow-hidden bg-[#090d16]"
    >
      {/* Subtle background ambient gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[250px] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      {/* Background grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none -z-10"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '48px 48px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs sm:text-sm text-slate-300 mb-6 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="font-medium text-slate-200">
                {PERSONAL_INFO.status}
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-[1.12] mb-6">
              Modern Websites, Built for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400">
                Growing Businesses.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-slate-300 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl mb-8">
              {PERSONAL_INFO.bioSupporting}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <button
                id="hero-primary-cta"
                onClick={onExploreProjects}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/35 transition-all duration-200 cursor-pointer active:scale-[0.98]"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-secondary-cta"
                onClick={onContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 transition-all duration-200 cursor-pointer active:scale-[0.98]"
              >
                <span>Let's Work Together</span>
                <ArrowUpRight className="w-4 h-4 text-cyan-400" />
              </button>
            </div>

            {/* Key Value Micro-Tags */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 border-t border-slate-800/80 w-full">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="text-xs sm:text-sm text-slate-300">Clean Modern UI</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-teal-400 shrink-0" />
                <span className="text-xs sm:text-sm text-slate-300">Fast Development</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="text-xs sm:text-sm text-slate-300">100% Mobile Ready</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Browser & Code Mockup */}
          <div className="lg:col-span-5 w-full">
            <div className="relative rounded-2xl bg-gradient-to-b from-slate-800/60 to-slate-900/90 border border-slate-700/60 shadow-2xl shadow-black/40 overflow-hidden backdrop-blur-xl">
              
              {/* Window Header / Controls */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-950/80 border-b border-slate-800">
                {/* Window Dots */}
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80 border border-rose-600/40"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-600/40"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-600/40"></div>
                </div>

                {/* Tab switcher */}
                <div className="flex items-center bg-slate-900 rounded-lg p-0.5 border border-slate-800 text-[11px] font-medium">
                  <button
                    onClick={() => setActiveTab('preview')}
                    className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer flex items-center gap-1 ${
                      activeTab === 'preview' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Eye className="w-3 h-3" />
                    <span>Live UI</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('code')}
                    className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer flex items-center gap-1 ${
                      activeTab === 'code' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Code2 className="w-3 h-3" />
                    <span>Code</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('speed')}
                    className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer flex items-center gap-1 ${
                      activeTab === 'speed' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Sparkles className="w-3 h-3 text-cyan-400" />
                    <span>AI Flow</span>
                  </button>
                </div>

                {/* Device toggle */}
                <div className="flex items-center gap-1 text-slate-400">
                  <button
                    onClick={() => setViewportMode('desktop')}
                    className={`p-1 rounded cursor-pointer ${viewportMode === 'desktop' ? 'text-cyan-400 bg-slate-800' : 'hover:text-slate-200'}`}
                    title="Desktop Preview"
                    aria-label="Desktop Preview"
                  >
                    <Laptop className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setViewportMode('mobile')}
                    className={`p-1 rounded cursor-pointer ${viewportMode === 'mobile' ? 'text-cyan-400 bg-slate-800' : 'hover:text-slate-200'}`}
                    title="Mobile View"
                    aria-label="Mobile View"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* URL Address Bar */}
              <div className="px-4 py-2 bg-slate-900/90 border-b border-slate-800/80 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                <div className="w-full bg-slate-950/70 rounded-md px-3 py-1 text-[11px] font-mono text-slate-400 flex items-center justify-between border border-slate-800/50">
                  <span>https://velora-rest.netlify.app/</span>
                  <span className="text-[10px] text-cyan-400/90 font-sans font-medium">HTTPS • SSL Secured</span>
                </div>
              </div>

              {/* Mockup Content Area */}
              <div className="p-4 sm:p-5 bg-gradient-to-b from-slate-950 to-slate-900 min-h-[310px] flex flex-col justify-between">
                
                {/* Tab: Live UI Preview */}
                {activeTab === 'preview' && (
                  <div className={`transition-all duration-300 ${viewportMode === 'mobile' ? 'max-w-[260px] mx-auto' : 'w-full'}`}>
                    <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 shadow-inner">
                      {/* Mini Navbar */}
                      <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                        <div className="flex items-center gap-1.5">
                          <div className="w-4 h-4 rounded-md bg-gradient-to-tr from-cyan-500 to-blue-500"></div>
                          <span className="text-[11px] font-bold text-slate-200">Aura Studio</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[9px] text-slate-400 font-medium">
                          <span>Services</span>
                          <span>Work</span>
                          <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-semibold">Book</span>
                        </div>
                      </div>

                      {/* Mini Hero Card */}
                      <div className="rounded-lg bg-gradient-to-r from-cyan-950/40 to-slate-900 border border-cyan-900/30 p-3 mb-3">
                        <span className="text-[9px] uppercase tracking-wider text-cyan-400 font-semibold">Ready for Clients</span>
                        <h4 className="text-xs font-bold text-white mt-0.5 mb-1">Empowering Local Brands</h4>
                        <p className="text-[10px] text-slate-400 leading-tight mb-2">
                          Tailored business layouts with instant booking and responsive mobile speed.
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-[9px] font-medium text-white bg-cyan-500 px-2 py-0.5 rounded">
                            <span>Get Started</span>
                          </span>
                          <span className="text-[9px] text-slate-400">⚡ Responsive Flow</span>
                        </div>
                      </div>

                      {/* Mini Feature Stats */}
                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-2 rounded-md bg-slate-950/60 border border-slate-800">
                          <div className="text-[10px] text-slate-400">Responsive</div>
                          <div className="text-xs font-bold text-emerald-400 font-mono">Mobile → Desktop</div>
                        </div>
                        <div className="p-2 rounded-md bg-slate-950/60 border border-slate-800">
                          <div className="text-[10px] text-slate-400">Code Quality</div>
                          <div className="text-xs font-bold text-cyan-400 font-mono">Clean & Semantic</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab: Clean Code Snippet */}
                {activeTab === 'code' && (
                  <div className="w-full font-mono text-[11px] leading-relaxed text-slate-300 bg-slate-950 p-3.5 rounded-xl border border-slate-800 overflow-x-auto">
                    <div className="text-slate-500 mb-1">// App.tsx - Responsive Business Component</div>
                    <div>
                      <span className="text-purple-400">export const</span> <span className="text-yellow-300">ClientShowcase</span> = () =&gt; &#123;
                    </div>
                    <div className="pl-3">
                      <span className="text-purple-400">const</span> &#91;ready, setReady&#93; = <span className="text-cyan-300">useState</span>(<span className="text-amber-400">true</span>);
                    </div>
                    <div className="pl-3">
                      <span className="text-purple-400">return</span> (
                    </div>
                    <div className="pl-6 text-slate-400">
                      &lt;<span className="text-blue-400">section</span> <span className="text-teal-300">className</span>=<span className="text-emerald-300">"grid responsive-layout"</span>&gt;
                    </div>
                    <div className="pl-9 text-slate-400">
                      &lt;<span className="text-blue-400">ConversionEngine</span> <span className="text-teal-300">leadGen</span>=&#123;<span className="text-amber-400">true</span>&#125; /&gt;
                    </div>
                    <div className="pl-6 text-slate-400">
                      &lt;/<span className="text-blue-400">section</span>&gt;
                    </div>
                    <div className="pl-3 text-slate-400">);</div>
                    <div>&#125;;</div>
                    <div className="mt-2 text-emerald-400 text-[10px] flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      <span>TypeScript strict types • 0 lint errors</span>
                    </div>
                  </div>
                )}

                {/* Tab: AI-Assisted Workflow */}
                {activeTab === 'speed' && (
                  <div className="w-full space-y-2.5">
                    <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 flex items-start gap-2.5">
                      <div className="w-6 h-6 rounded-md bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Sparkles className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-white">AI-Assisted Scaffolding</div>
                        <p className="text-[11px] text-slate-400">Rapidly drafting semantic layouts and boilerplates in minutes.</p>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 flex items-start gap-2.5">
                      <div className="w-6 h-6 rounded-md bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Code2 className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-white">Human Craft & Quality Control</div>
                        <p className="text-[11px] text-slate-400">Hand-tuning typography, spacing, business logic and accessibility.</p>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 flex items-start gap-2.5">
                      <div className="w-6 h-6 rounded-md bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-white">Faster Client Delivery</div>
                        <p className="text-[11px] text-slate-400">Cost-effective turnaround without sacrificing code standards.</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Footer bar of mockup */}
                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    <span>Laiba Amir • Developer Studio</span>
                  </span>
                  <span className="font-mono text-cyan-300">Ready for Launch</span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
