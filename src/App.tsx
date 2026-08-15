import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { Process } from './components/Process';
import { WhyChooseMe } from './components/WhyChooseMe';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedServicePreset, setSelectedServicePreset] = useState<string>('Business Websites');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedServicePreset(serviceTitle);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Sticky Navbar */}
      <Navbar onNavigate={scrollToSection} />

      {/* Main Content Sections */}
      <main id="main-content">
        <Hero
          onExploreProjects={() => scrollToSection('projects')}
          onContactClick={() => scrollToSection('contact')}
        />

        <About
          onContactClick={() => scrollToSection('contact')}
        />

        <Services
          onSelectService={handleSelectService}
        />

        <Projects />

        <Process
          onContactClick={() => scrollToSection('contact')}
        />

        <WhyChooseMe />

        <Contact
          selectedServicePreset={selectedServicePreset}
        />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
