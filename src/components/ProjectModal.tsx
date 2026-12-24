import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { ProjectCaseStudy } from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { GitHubIcon } from './SocialIcons';

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-hero-bg/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-gutter-md animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-light-surface text-light-on-surface rounded-lg border border-light-outline-variant max-w-2xl w-full max-h-[90dvh] overflow-y-auto p-5 sm:p-gutter-xl flex flex-col gap-gutter-md animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex flex-wrap items-center gap-gutter-xs font-mono text-mono-sm text-light-on-surface-variant">
              {project.tags.map((tag, idx) => (
                <span key={tag} className="inline-flex items-center gap-gutter-xs">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{tag}</span>
                </span>
              ))}
            </div>
            <h3
              id="project-modal-title"
              className="font-headline text-xl sm:text-headline-sm text-light-on-surface"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="w-11 h-11 shrink-0 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low shrink-0">
          <SafeImage
            src={project.imageUrl}
            alt={project.imageAlt}
            className="w-full aspect-video object-cover"
            fallbackTitle={project.title}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded bg-light-surface-container-low p-3.5 sm:p-gutter-md flex flex-col gap-gutter-xs"
            >
              <span className="font-headline text-title-md sm:text-title-lg text-light-on-surface tabular-nums">
                {m.value}
              </span>
              <span className="font-body text-xs sm:text-body-sm text-light-on-surface-variant">
                {m.label}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <div>
            <h4 className="font-label text-label-md text-light-on-surface mb-1">
              Data Architecture
            </h4>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              {project.architectureSummary}
            </p>
          </div>

          <div>
            <h4 className="font-label text-label-md text-light-on-surface mb-1.5">
              Key Deliverables
            </h4>
            <ul className="flex flex-col gap-gutter-xs">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-gutter-sm font-body text-body-sm text-light-on-surface-variant"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-light-secondary mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group min-h-[44px] inline-flex items-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-2.5 font-label text-label-lg whitespace-nowrap shrink-0 hover:opacity-90 transition-all duration-state-change active:scale-95"
          >
            <GitHubIcon className="w-[18px] h-[18px] shrink-0" />
            <span>View on GitHub</span>
            <ArrowUpRight
              className="w-[18px] h-[18px] transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-full border border-light-outline-variant px-gutter-lg py-2.5 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap shrink-0 transition-colors duration-state-change"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
