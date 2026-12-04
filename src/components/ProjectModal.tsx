import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ContactButton } from './ContactButton';
import { ImageWithFallback } from './ImageWithFallback';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onBookSimilar: (projectTitle: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onBookSimilar,
}: ProjectModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const allImages = [project.col1Images[0], project.col1Images[1], project.col2Image];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[32px] border-2 border-[#D7E2EA]/40 bg-[#0C0C0C] text-[#D7E2EA] p-5 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-baseline gap-4 min-w-0">
            <span className="text-3xl sm:text-5xl font-black tabular-nums text-[#D7E2EA]">
              {project.number}
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                <span>{project.category}</span>
              </div>
              <h3
                id="project-modal-title"
                className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#D7E2EA]"
              >
                {project.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="w-10 h-10 shrink-0 rounded-full border border-[#D7E2EA]/30 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="w-full h-[260px] sm:h-[380px] rounded-[28px] overflow-hidden bg-[#141518] mb-4">
          <ImageWithFallback
            src={allImages[activeImageIdx]}
            alt={project.previewLabels[activeImageIdx]}
            fallbackLabel={project.previewLabels[activeImageIdx]}
            className="w-full h-full object-cover block"
          />
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {allImages.map((imgUrl, idx) => (
            <button
              key={imgUrl}
              type="button"
              onClick={() => setActiveImageIdx(idx)}
              className={`h-20 sm:h-24 rounded-2xl overflow-hidden border-2 transition-opacity cursor-pointer ${
                activeImageIdx === idx
                  ? 'border-[#D7E2EA] opacity-100'
                  : 'border-transparent opacity-55 hover:opacity-85'
              }`}
            >
              <ImageWithFallback
                src={imgUrl}
                alt={project.previewLabels[idx]}
                fallbackLabel={project.previewLabels[idx]}
                className="w-full h-full object-cover block"
              />
            </button>
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <p className="text-sm sm:text-base font-light leading-relaxed text-[#D7E2EA]/80">
              {project.summary}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-[#D7E2EA]/60">
              {project.deliverables.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <span>{item}</span>
                  {idx < project.deliverables.length - 1 && (
                    <span aria-hidden="true">&middot;</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <ContactButton
              label="Let's Connect"
              onClick={() => onBookSimilar(project.title)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
