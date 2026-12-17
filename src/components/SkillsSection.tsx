import {
  BarChart3,
  Gauge,
  LineChart,
  PieChart,
  TrendingUp,
} from 'lucide-react';
import {
  CORE_EXPERTISE,
  ExpertiseItem,
  TECH_STACK,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

function TechLogo({ id }: { id: string }) {
  switch (id) {
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="8" ry="3" stroke="#336791" strokeWidth="2" />
          <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" stroke="#336791" strokeWidth="2" />
          <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" stroke="#336791" strokeWidth="2" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <path
            d="M12 2C8.5 2 8.7 3.5 8.7 3.5V6h3.4v.8H6.5S4 6.5 4 10.2s2.2 3.6 2.2 3.6h1.3v-1.8s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.2S15.9 2 12 2Zm-1.8 1.3a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z"
            fill="#3776AB"
          />
          <path
            d="M12 22c3.5 0 3.3-1.5 3.3-1.5V18h-3.4v-.8h5.6s2.5.3 2.5-3.4-2.2-3.6-2.2-3.6h-1.3V12s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.6S8.1 22 12 22Zm1.8-1.3a.7.7 0 1 1 0-1.4.7.7 0 0 1 0-1.4Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'powerbi':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <rect x="4" y="13" width="4" height="8" rx="1" fill="#F2C811" />
          <rect x="10" y="9" width="4" height="12" rx="1" fill="#E6AD10" />
          <rect x="16" y="4" width="4" height="17" rx="1" fill="#C88A0A" />
        </svg>
      );
    case 'tableau':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <path d="M12 2v5M9.5 4.5h5" stroke="#E97627" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 17v5M9.5 19.5h5" stroke="#E97627" strokeWidth="2" strokeLinecap="round" />
          <path d="M2 12h5M4.5 9.5v5" stroke="#1F4E79" strokeWidth="2" strokeLinecap="round" />
          <path d="M17 12h5M19.5 9.5v5" stroke="#1F4E79" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 8.5v7M8.5 12h7" stroke="#5C6B73" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'excel':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" fill="#1D6F42" />
          <path d="M8.5 8.5L15.5 15.5M15.5 8.5L8.5 15.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#121413" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.09.68-.22.68-.49 0-.24-.01-.89-.01-1.74-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      );
  }
}

function ExpertiseIcon({ icon }: { icon: ExpertiseItem['icon'] }) {
  const cls =
    'w-5 h-5 text-light-secondary mt-0.5 shrink-0 transition-transform duration-state-change group-hover:scale-110';
  switch (icon) {
    case 'analytics':
      return <PieChart className={cls} aria-hidden="true" />;
    case 'insights':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'query_stats':
      return <LineChart className={cls} aria-hidden="true" />;
    case 'speed':
      return <Gauge className={cls} aria-hidden="true" />;
    case 'bar_chart':
      return <BarChart3 className={cls} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-light-surface-container-low border-y border-light-outline-variant py-12 sm:py-16 lg:py-section-lg"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-start">
          {/* Left: Technical Stack with Original Logos */}
          <Reveal className="lg:col-span-7 flex flex-col gap-5 sm:gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Technical Stack
              </h2>
              <p className="font-body text-sm sm:text-body-md text-light-on-surface-variant">
                Production tools used daily to extract, model, automate, and
                visualize business data.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-gutter-md">
              {TECH_STACK.map((tech) => (
                <div
                  key={tech.id}
                  className="group rounded-md bg-light-surface-container-high border border-light-outline-variant p-4 sm:p-gutter-lg flex flex-col gap-gutter-sm transition-all duration-card-hover hover:-translate-y-1 hover:border-light-primary hover:shadow-sm"
                >
                  <div className="w-10 h-10 rounded bg-light-surface-container-low flex items-center justify-center transition-transform duration-state-change group-hover:scale-110">
                    <TechLogo id={tech.id} />
                  </div>
                  <span className="font-headline text-base sm:text-title-md text-light-on-surface">
                    {tech.name}
                  </span>
                  <span className="font-body text-xs sm:text-body-sm text-light-on-surface-variant">
                    {tech.description}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right: Domain Expertise Breakdown */}
          <Reveal delayMs={120} className="lg:col-span-5 flex flex-col gap-gutter-md">
            <h3 className="font-headline text-xl sm:text-headline-sm text-light-on-surface">
              Core Expertise
            </h3>
            <div className="flex flex-col divide-y divide-light-outline-variant rounded-md bg-light-surface-container-high border border-light-outline-variant overflow-hidden">
              {CORE_EXPERTISE.map((item) => (
                <div
                  key={item.id}
                  className="group p-4 sm:p-gutter-md flex items-start gap-3 sm:gap-gutter-md transition-colors duration-state-change hover:bg-light-surface-container-low"
                >
                  <ExpertiseIcon icon={item.icon} />
                  <div>
                    <h4 className="font-headline text-base sm:text-title-md text-light-on-surface">
                      {item.title}
                    </h4>
                    <p className="font-body text-xs sm:text-body-sm text-light-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
