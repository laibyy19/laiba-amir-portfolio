import React, { useState } from 'react';
import { 
  ExternalLink, 
  Sparkles, 
  Layers, 
  Calendar, 
  Utensils, 
  Image as ImageIcon, 
  Smartphone, 
  Laptop, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight 
} from 'lucide-react';
import { FEATURED_PROJECT } from '../data/portfolioData';

export const Projects: React.FC = () => {
  const [activePreviewView, setActivePreviewView] = useState<'hero' | 'menu' | 'reservation'>('hero');

  return (
    <section id="projects" className="py-24 bg-[#0c121e] border-t border-slate-800/80 relative">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[400px] bg-cyan-600/5 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Case Study</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Featured Work
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mt-2">
            Real-world web applications built with modern frontend frameworks, elegant typography, and responsive user flows.
          </p>
        </div>

        {/* Featured Project Showcase: Velora Restaurant */}
        <div 
          id="featured-project-velora"
          className="rounded-3xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-700/70 p-6 sm:p-8 lg:p-10 shadow-2xl shadow-black/50 backdrop-blur-xl mb-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left: Project Details & Action */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div>
                {/* Category & Status */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
                    {FEATURED_PROJECT.category}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    Live Production Deployment
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight mb-2">
                  {FEATURED_PROJECT.title}
                </h3>
                <p className="text-sm font-medium text-cyan-400 mb-4">
                  {FEATURED_PROJECT.subtitle}
                </p>

                {/* Description */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                  {FEATURED_PROJECT.description}
                </p>

                {/* Key Features List */}
                <div className="space-y-2.5 mb-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                    Key Implementations:
                  </div>
                  {FEATURED_PROJECT.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Badges */}
                <div className="space-y-2 mb-8">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                    Technologies Used:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {FEATURED_PROJECT.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-slate-900 text-cyan-300 border border-slate-700/80 shadow-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-4">
                <a
                  id="velora-live-demo-btn"
                  href={FEATURED_PROJECT.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/35 transition-all duration-200 cursor-pointer active:scale-[0.98]"
                >
                  <span>Open Live Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <span className="text-xs text-slate-400 font-mono">
                  Opens in new tab • velora-rest.netlify.app
                </span>
              </div>
            </div>

            {/* Right: Rich Interactive Browser Mockup for Velora */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-slate-950 border border-slate-700/80 overflow-hidden shadow-2xl">
                
                {/* Browser Toolbar */}
                <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  </div>

                  {/* View switcher tabs */}
                  <div className="flex items-center gap-1 bg-slate-950 rounded-lg p-1 border border-slate-800 text-xs">
                    <button
                      onClick={() => setActivePreviewView('hero')}
                      className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer flex items-center gap-1.5 ${
                        activePreviewView === 'hero' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Laptop className="w-3 h-3" />
                      <span>Dining Hero</span>
                    </button>
                    <button
                      onClick={() => setActivePreviewView('menu')}
                      className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer flex items-center gap-1.5 ${
                        activePreviewView === 'menu' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Utensils className="w-3 h-3" />
                      <span>Menu</span>
                    </button>
                    <button
                      onClick={() => setActivePreviewView('reservation')}
                      className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer flex items-center gap-1.5 ${
                        activePreviewView === 'reservation' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Calendar className="w-3 h-3" />
                      <span>Reservation</span>
                    </button>
                  </div>

                  <a
                    href={FEATURED_PROJECT.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 text-slate-400 hover:text-cyan-300 transition-colors"
                    title="Launch URL"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                {/* URL Bar */}
                <div className="px-4 py-2 bg-slate-900/60 border-b border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                    <span className="text-slate-300">https://velora-rest.netlify.app/</span>
                  </div>
                  <span className="text-[10px] text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40">
                    Live React SPA
                  </span>
                </div>

                {/* Simulated High-Fidelity Restaurant UI Canvas */}
                <div className="p-6 bg-[#0a0e17] min-h-[360px] flex flex-col justify-between">
                  
                  {/* Hero View */}
                  {activePreviewView === 'hero' && (
                    <div className="space-y-4">
                      {/* Nav Mock */}
                      <div className="flex items-center justify-between pb-3 border-b border-amber-900/20">
                        <div className="font-serif tracking-widest text-amber-200 font-bold text-sm">
                          VELORA
                        </div>
                        <div className="flex items-center gap-3 text-[11px] text-amber-100/70">
                          <span>Story</span>
                          <span>Menu</span>
                          <span>Gallery</span>
                          <span className="px-2 py-1 rounded bg-amber-600/30 text-amber-200 border border-amber-500/30">
                            Book Table
                          </span>
                        </div>
                      </div>

                      {/* Hero Banner Mock */}
                      <div className="relative rounded-xl p-6 bg-gradient-to-br from-amber-950/40 via-stone-900 to-stone-950 border border-amber-800/30 overflow-hidden text-center">
                        <div className="text-[10px] font-mono uppercase tracking-widest text-amber-400 mb-1">
                          Artisan Culinary Experience
                        </div>
                        <h4 className="font-serif text-xl sm:text-2xl text-amber-100 font-semibold mb-2">
                          Where Gastronomy Meets Elegance
                        </h4>
                        <p className="text-xs text-stone-400 max-w-md mx-auto mb-4">
                          Seasonal ingredients curated by master chefs in an unforgettable refined ambience.
                        </p>
                        <div className="flex items-center justify-center gap-3">
                          <span className="px-3 py-1.5 rounded-md bg-amber-500 text-stone-950 font-semibold text-xs shadow-md">
                            Reserve Experience
                          </span>
                          <span className="px-3 py-1.5 rounded-md bg-stone-800 text-amber-200 text-xs border border-stone-700">
                            Explore Tasting Menu
                          </span>
                        </div>
                      </div>

                      {/* Feature Highlights Grid */}
                      <div className="grid grid-cols-3 gap-2">
                        <div className="p-2.5 rounded-lg bg-stone-900/60 border border-stone-800 text-center">
                          <div className="text-xs font-serif font-bold text-amber-300">Michelin Craft</div>
                          <div className="text-[10px] text-stone-400">Award-grade execution</div>
                        </div>
                        <div className="p-2.5 rounded-lg bg-stone-900/60 border border-stone-800 text-center">
                          <div className="text-xs font-serif font-bold text-amber-300">Private Dining</div>
                          <div className="text-[10px] text-stone-400">Intimate gatherings</div>
                        </div>
                        <div className="p-2.5 rounded-lg bg-stone-900/60 border border-stone-800 text-center">
                          <div className="text-xs font-serif font-bold text-amber-300">Curated Cellar</div>
                          <div className="text-[10px] text-stone-400">200+ vintage wines</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Menu View */}
                  {activePreviewView === 'menu' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-serif font-bold text-amber-200">Interactive Menu Showcase</span>
                        <div className="flex gap-1">
                          <span className="px-2 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30">Starters</span>
                          <span className="px-2 py-0.5 rounded text-[10px] bg-stone-900 text-stone-400">Mains</span>
                          <span className="px-2 py-0.5 rounded text-[10px] bg-stone-900 text-stone-400">Desserts</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="p-3 rounded-lg bg-stone-900/80 border border-stone-800 flex items-center justify-between">
                          <div>
                            <div className="text-xs font-semibold text-amber-100">Pan-Seared Hokkaido Scallops</div>
                            <div className="text-[10px] text-stone-400">Cauliflower mousseline, truffle emulsion & Oscietra caviar</div>
                          </div>
                          <span className="text-xs font-mono font-bold text-amber-400">$38</span>
                        </div>

                        <div className="p-3 rounded-lg bg-stone-900/80 border border-stone-800 flex items-center justify-between">
                          <div>
                            <div className="text-xs font-semibold text-amber-100">Dry-Aged Wagyu A5 Tenderloin</div>
                            <div className="text-[10px] text-stone-400">Smoked marrow jus, wild morels & potato pave</div>
                          </div>
                          <span className="text-xs font-mono font-bold text-amber-400">$85</span>
                        </div>

                        <div className="p-3 rounded-lg bg-stone-900/80 border border-stone-800 flex items-center justify-between">
                          <div>
                            <div className="text-xs font-semibold text-amber-100">Valrhona Dark Chocolate Sphere</div>
                            <div className="text-[10px] text-stone-400">Gold leaf, salted caramel core & Tahitian vanilla gelato</div>
                          </div>
                          <span className="text-xs font-mono font-bold text-amber-400">$24</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Reservation View */}
                  {activePreviewView === 'reservation' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-serif font-bold text-amber-200">Table Reservation System</span>
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded">Local Storage Enabled</span>
                      </div>

                      <div className="p-4 rounded-xl bg-stone-900/90 border border-stone-800 space-y-3">
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <div className="text-[10px] text-stone-400 mb-1">Select Date</div>
                            <div className="p-2 rounded bg-stone-950 border border-stone-800 text-xs text-stone-200 flex items-center justify-between">
                              <span>Tomorrow, 7:30 PM</span>
                              <Calendar className="w-3.5 h-3.5 text-amber-400" />
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] text-stone-400 mb-1">Guests</div>
                            <div className="p-2 rounded bg-stone-950 border border-stone-800 text-xs text-stone-200">
                              2 Guests (Main Hall)
                            </div>
                          </div>
                        </div>

                        <div className="p-2.5 rounded bg-emerald-950/40 border border-emerald-800/40 text-emerald-300 text-[11px] flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>Instant frontend validation & booking confirmation flow</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Preview Footer */}
                  <div className="pt-3 mt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Client: Velora Fine Dining</span>
                    <a
                      href={FEATURED_PROJECT.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1"
                    >
                      <span>Explore Live Site</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>

        {/* Subtle "More Projects Coming Soon" Area */}
        <div className="rounded-2xl bg-slate-900/30 border border-dashed border-slate-800 p-8 text-center max-w-3xl mx-auto">
          <div className="w-10 h-10 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-3">
            <Layers className="w-5 h-5 text-cyan-400" />
          </div>
          <h4 className="font-display font-bold text-lg text-slate-200 mb-1">
            More Projects Coming Soon
          </h4>
          <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto">
            More projects coming soon. New case studies will be added as completed projects are launched.
          </p>
        </div>

      </div>
    </section>
  );
};
