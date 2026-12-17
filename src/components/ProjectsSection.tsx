import { ArrowUpRight } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  PROFILE_META,
  ProjectCaseStudy,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="max-w-[1240px] mx-auto px-4 sm:px-page-margin py-12 sm:py-16 lg:py-section-lg"
    >
      <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-gutter-md mb-8 sm:mb-section-sm">
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Featured Projects
          </h2>
          <p className="font-body text-sm sm:text-body-md text-light-on-surface-variant max-w-2xl text-pretty">
            End-to-end analytics solutions designed around real business
            problems, clean data modeling, and measurable executive insights.
          </p>
        </div>

        <a
          href={PROFILE_META.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:text-light-secondary whitespace-nowrap shrink-0 transition-colors duration-state-change"
        >
          <span>All Repositories on GitHub</span>
          <ArrowUpRight
            className="w-[18px] h-[18px] transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </Reveal>

      <div className="flex flex-col gap-8 sm:gap-section-sm">
        {FEATURED_PROJECTS.map((project, index) => (
          <Reveal key={project.id} delayMs={index * 60}>
            <article className="rounded-lg bg-light-surface-container-high border border-light-outline-variant p-4 sm:p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-gutter-xl items-center transition-all duration-card-hover ease-card-hover hover:-translate-y-1 hover:shadow-md">
              {/* Preview Media */}
              <div
                className={`lg:col-span-6 ${
                  project.imageLeft ? '' : 'lg:order-2'
                } rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-low`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect ${project.title} case study`}
                  className="block w-full text-left group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <SafeImage
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    className="w-full aspect-video object-cover transition-transform duration-500 ease-surface-enter group-hover:scale-[1.03]"
                    fallbackTitle={project.title}
                    fallbackSubtitle={project.tags.join(' · ')}
                  />
                </button>
              </div>

              {/* Project Details */}
              <div
                className={`lg:col-span-6 ${
                  project.imageLeft ? '' : 'lg:order-1'
                } flex flex-col gap-4 sm:gap-gutter-md`}
              >
                <div className="flex flex-wrap items-center gap-gutter-xs">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={tag}
                      className={`font-mono text-mono-sm px-3 py-1 rounded-full transition-colors duration-state-change ${
                        idx === 0
                          ? 'bg-accent text-on-accent'
                          : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-headline text-xl sm:text-headline-sm text-light-on-surface">
                  {project.title}
                </h3>

                <div className="grid grid-cols-1 gap-gutter-sm">
                  <div className="rounded bg-light-surface-container-low p-3.5 sm:p-gutter-md transition-colors duration-state-change hover:bg-light-surface-container">
                    <span className="font-label text-label-sm text-light-on-surface block mb-1">
                      Business Problem
                    </span>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      {project.businessProblem}
                    </p>
                  </div>

                  <div className="rounded bg-light-surface-container-low p-3.5 sm:p-gutter-md transition-colors duration-state-change hover:bg-light-surface-container">
                    <span className="font-label text-label-sm text-light-on-surface block mb-1">
                      Key Insights
                    </span>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty tabular-nums">
                      {project.keyInsights}
                    </p>
                  </div>
                </div>

                <footer className="pt-gutter-xs flex flex-wrap items-center justify-between gap-3 sm:gap-gutter-md">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn min-h-[44px] inline-flex items-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-5 sm:px-gutter-lg py-2.5 font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change hover:-translate-y-0.5 active:scale-95"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight
                      className="w-[18px] h-[18px] transition-transform duration-state-change group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="min-h-[44px] px-2 font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface underline-offset-4 hover:underline whitespace-nowrap shrink-0 transition-colors duration-state-change"
                  >
                    Inspect Architecture
                  </button>
                </footer>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
