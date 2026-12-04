import { useEffect, useRef, useState } from 'react';
import {
  MARQUEE_IMAGES,
  MARQUEE_ROW_1_LABELS,
  MARQUEE_ROW_2_LABELS,
} from '../data/portfolioData';
import { ImageWithFallback } from './ImageWithFallback';

const ROW_1_BASE = MARQUEE_IMAGES.slice(0, 11);
const ROW_2_BASE = MARQUEE_IMAGES.slice(11);
const ROW_1_ITEMS = [...ROW_1_BASE, ...ROW_1_BASE, ...ROW_1_BASE];
const ROW_2_ITEMS = [...ROW_2_BASE, ...ROW_2_BASE, ...ROW_2_BASE];

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    let rafId = 0;

    const updateOffset = () => {
      const node = sectionRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const calculated = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(calculated);
    };

    const handleScroll = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      rafId = requestAnimationFrame(updateOffset);
    };

    updateOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Entrepreneurship and Mentorship Showcase Marquee"
      className="w-full bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        <div
          className="flex gap-3 -ml-[2600px]"
          style={{
            transform: `translate3d(${offset - 200}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {ROW_1_ITEMS.map((src, idx) => {
            const label = MARQUEE_ROW_1_LABELS[idx % ROW_1_BASE.length];
            return (
              <div
                key={`row1-${idx}`}
                className="w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden bg-[#141518]"
              >
                <ImageWithFallback
                  src={src}
                  alt={label}
                  loading="lazy"
                  fallbackLabel={label}
                  className="w-[420px] h-[270px] rounded-2xl object-cover block"
                />
              </div>
            );
          })}
        </div>

        <div
          className="flex gap-3 -ml-[1800px]"
          style={{
            transform: `translate3d(${-(offset - 200)}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {ROW_2_ITEMS.map((src, idx) => {
            const label = MARQUEE_ROW_2_LABELS[idx % ROW_2_BASE.length];
            return (
              <div
                key={`row2-${idx}`}
                className="w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden bg-[#141518]"
              >
                <ImageWithFallback
                  src={src}
                  alt={label}
                  loading="lazy"
                  fallbackLabel={label}
                  className="w-[420px] h-[270px] rounded-2xl object-cover block"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
