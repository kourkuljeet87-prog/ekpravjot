import { HERO_PORTRAIT_URL } from '../data/portfolioData';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';
import { ImageWithFallback } from './ImageWithFallback';
import { Magnet } from './Magnet';

interface HeroSectionProps {
  onOpenContact: () => void;
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      className="relative h-screen w-full flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      <div className="w-full">
        <FadeIn delay={0} y={-20} as="header">
          <nav
            aria-label="Primary Navigation"
            className="w-full flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
          >
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('about');
              }}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 hover:opacity-70 transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-[#D7E2EA] focus-visible:outline-offset-4"
            >
              About
            </a>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('services');
              }}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 hover:opacity-70 transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-[#D7E2EA] focus-visible:outline-offset-4"
            >
              Services
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 hover:opacity-70 transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-[#D7E2EA] focus-visible:outline-offset-4"
            >
              Projects
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 hover:opacity-70 transition-opacity duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D7E2EA] focus-visible:outline-offset-4"
            >
              Contact
            </button>
          </nav>
        </FadeIn>

        <div className="overflow-hidden w-full px-2 sm:px-4">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw] mt-6 sm:mt-4 md:-mt-5 select-none">
              ekPravjot
            </h1>
          </FadeIn>
        </div>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 z-10 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] pointer-events-auto">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="w-full"
          >
            <ImageWithFallback
              src={HERO_PORTRAIT_URL}
              alt="Pravjot Singh Deol -- Entrepreneur & Business Coach portrait"
              fallbackLabel="Pravjot Singh Deol"
              className="w-full h-auto object-contain select-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
            />
          </Magnet>
        </FadeIn>
      </div>

      <div className="relative z-20 w-full flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            An Entrepreneur Driven by Building Businesses, Empowering People &amp; Creating
            Opportunities.
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton label="Let's Connect" onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
}
