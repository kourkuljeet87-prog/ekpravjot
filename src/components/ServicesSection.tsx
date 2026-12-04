import { ArrowUpRight } from 'lucide-react';
import { SERVICES_LIST } from '../data/portfolioData';
import { FadeIn } from './FadeIn';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative z-0 w-full bg-[#D7E2EA] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-36 md:pb-44"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            className="font-black uppercase text-center leading-none tracking-tight text-[#0C0C0C] mb-14 sm:mb-18 md:mb-24"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Services
          </h2>
        </FadeIn>

        <div className="divide-y divide-[#0C0C0C]/20 border-t border-b border-[#0C0C0C]/20">
          {SERVICES_LIST.map((service, index) => (
            <FadeIn key={service.number} delay={index * 0.06} y={24}>
              <button
                type="button"
                onClick={() => onSelectService(service.name)}
                className="group w-full text-left py-8 sm:py-10 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 md:gap-10 cursor-pointer transition-colors duration-200 hover:bg-[#0C0C0C]/[0.04] px-3 sm:px-5 rounded-2xl focus-visible:outline-2 focus-visible:outline-[#0C0C0C] focus-visible:outline-offset-4"
              >
                <div className="flex items-baseline gap-5 sm:gap-8 md:gap-10 md:w-[46%] shrink-0">
                  <span
                    className="font-black tabular-nums leading-none text-[#0C0C0C]/35 group-hover:text-[#0C0C0C] transition-colors duration-200 select-none"
                    style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)' }}
                  >
                    {service.number}
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-tight text-[#0C0C0C]">
                    {service.name}
                  </h3>
                </div>

                <p className="text-sm sm:text-base md:text-lg font-normal leading-relaxed text-[#0C0C0C]/75 md:flex-1">
                  {service.description}
                </p>

                <span
                  aria-hidden="true"
                  className="hidden md:flex w-12 h-12 shrink-0 rounded-full border-2 border-[#0C0C0C]/30 items-center justify-center text-[#0C0C0C] group-hover:bg-[#0C0C0C] group-hover:text-[#D7E2EA] group-hover:border-[#0C0C0C] transition-all duration-200"
                >
                  <ArrowUpRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
