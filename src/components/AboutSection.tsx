import { ABOUT_DECOR_IMAGES } from '../data/portfolioData';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';
import { ImageWithFallback } from './ImageWithFallback';

interface AboutSectionProps {
  onOpenContact: () => void;
}

const ABOUT_COPY = `I'm Pravjot Singh Deol, an entrepreneur, business coach, and digital growth enthusiast passionate about helping people discover their potential and create meaningful opportunities.
My journey revolves around entrepreneurship, leadership, personal development, and digital business. I believe that learning valuable skills, maintaining the right mindset, and receiving proper guidance can make a significant difference in someone's professional journey.
Through my content, mentorship, and training initiatives, I aim to help individuals develop high-income skills, improve their communication, build confidence, and explore opportunities in the digital world.
With a strong interest in business development and leadership, my vision is to continuously learn, grow, and empower others to achieve their goals.
Let's connect, share ideas, and grow together!`;

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 overflow-hidden"
    >
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px] z-0"
      >
        <ImageWithFallback
          src={ABOUT_DECOR_IMAGES.moon}
          alt="Vision and Growth Accent"
          fallbackLabel="Vision Accent"
          className="w-full h-auto object-contain"
        />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px] z-0"
      >
        <ImageWithFallback
          src={ABOUT_DECOR_IMAGES.objectBottomLeft}
          alt="Entrepreneurial Mindset Accent"
          fallbackLabel="Mindset Accent"
          className="w-full h-auto object-contain"
        />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px] z-0"
      >
        <ImageWithFallback
          src={ABOUT_DECOR_IMAGES.lego}
          alt="Skill Building Accent"
          fallbackLabel="Skills Accent"
          className="w-full h-auto object-contain"
        />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px] z-0"
      >
        <ImageWithFallback
          src={ABOUT_DECOR_IMAGES.groupBottomRight}
          alt="Community and Mentorship Accent"
          fallbackLabel="Mentorship Accent"
          className="w-full h-auto object-contain"
        />
      </FadeIn>

      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_COPY}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <FadeIn delay={0.15} y={20}>
          <ContactButton label="Let's Connect" onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
}
