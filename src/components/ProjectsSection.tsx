import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { PROJECTS_LIST, type ProjectItem } from '../data/portfolioData';
import { FadeIn } from './FadeIn';
import { ImageWithFallback } from './ImageWithFallback';
import { LiveProjectButton } from './LiveProjectButton';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  index,
  totalCards,
  progress,
  onSelectProject,
}: ProjectCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index / totalCards;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="h-[85vh] flex items-start justify-center sticky top-24 md:top-32">
      <motion.article
        style={{
          scale,
          top: `${index * 28}px`,
          willChange: 'transform',
        }}
        className="relative w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
      >
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 pb-4 sm:pb-6 md:pb-8">
          <div className="flex items-center gap-4 sm:gap-8 md:gap-10 min-w-0">
            <span
              className="font-black tabular-nums leading-[0.85] text-[#D7E2EA] shrink-0 select-none"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {project.number}
            </span>

            <div className="flex flex-col gap-1 min-w-0">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60 font-light">
                {project.category}
              </span>
              <h3 className="text-lg sm:text-2xl md:text-4xl font-medium uppercase tracking-tight text-[#D7E2EA] truncate">
                {project.title}
              </h3>
            </div>
          </div>

          <LiveProjectButton onClick={() => onSelectProject(project)} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-4 items-stretch">
          <div className="md:col-span-4 flex flex-col gap-3 sm:gap-4">
            <div
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#141518]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            >
              <ImageWithFallback
                src={project.col1Images[0]}
                alt={project.previewLabels[0]}
                loading="lazy"
                fallbackLabel={project.previewLabels[0]}
                className="w-full h-full object-cover block"
              />
            </div>

            <div
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#141518]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            >
              <ImageWithFallback
                src={project.col1Images[1]}
                alt={project.previewLabels[1]}
                loading="lazy"
                fallbackLabel={project.previewLabels[1]}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="w-full h-[220px] sm:h-[280px] md:h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#141518]">
              <ImageWithFallback
                src={project.col2Image}
                alt={project.previewLabels[2]}
                loading="lazy"
                fallbackLabel={project.previewLabels[2]}
                className="w-full h-full object-cover block"
              />
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const stackContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackContainerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24 sm:pb-32"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-24"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Project
          </h2>
        </FadeIn>

        <div ref={stackContainerRef} className="relative w-full">
          {PROJECTS_LIST.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              totalCards={PROJECTS_LIST.length}
              progress={scrollYProgress}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
