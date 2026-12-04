import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactModal } from './components/ContactModal';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { BRAND_IDENTITY, type ProjectItem } from './data/portfolioData';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const openContact = (service = '') => {
    setSelectedService(service);
    setIsContactOpen(true);
  };

  return (
    <div
      className="min-h-screen w-full bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ overflowX: 'clip' }}
    >
      <main>
        <HeroSection onOpenContact={() => openContact()} />
        <MarqueeSection />
        <AboutSection onOpenContact={() => openContact()} />
        <ServicesSection onSelectService={(serviceName) => openContact(serviceName)} />
        <ProjectsSection onSelectProject={(project) => setActiveProject(project)} />
      </main>

      <footer className="w-full bg-[#0C0C0C] border-t border-[#D7E2EA]/10 px-6 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm uppercase tracking-wider text-[#D7E2EA]/60">
        <div className="flex flex-col gap-1 text-center sm:text-left">
          <span>&copy; 2026 Pravjot Singh Deol &mdash; Entrepreneur &amp; Business Coach</span>
          <span className="text-[11px] sm:text-xs text-[#D7E2EA]/45">
            {BRAND_IDENTITY.tagline}
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a href="#about" className="hover:text-[#D7E2EA] transition-colors whitespace-nowrap">
            About
          </a>
          <a href="#services" className="hover:text-[#D7E2EA] transition-colors whitespace-nowrap">
            Services
          </a>
          <a href="#projects" className="hover:text-[#D7E2EA] transition-colors whitespace-nowrap">
            Projects
          </a>
          <button
            type="button"
            onClick={() => openContact()}
            className="hover:text-[#D7E2EA] transition-colors uppercase cursor-pointer whitespace-nowrap"
          >
            Contact
          </button>
        </div>
      </footer>

      <ContactModal
        isOpen={isContactOpen}
        initialService={selectedService}
        onClose={() => setIsContactOpen(false)}
      />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onBookSimilar={() => {
          setActiveProject(null);
          openContact('Business Mentorship');
        }}
      />
    </div>
  );
}
