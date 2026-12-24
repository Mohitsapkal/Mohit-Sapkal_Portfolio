import {
  ArrowUpRight,
  BarChart3,
  Gauge,
  LineChart,
  PieChart,
  TrendingUp,
} from 'lucide-react';
import {
  CORE_EXPERTISE,
  ExpertiseItem,
  PORTFOLIO_IMAGES,
  PROFILE_META,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';
import { AnimatedCounter } from './AnimatedCounter';

function ExpertiseIcon({ icon }: { icon: ExpertiseItem['icon'] }) {
  const cls =
    'w-5 h-5 text-light-secondary shrink-0 transition-transform duration-state-change group-hover:scale-110';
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

export function AboutSection() {
  return (
    <section
      id="about"
      className="max-w-[1240px] mx-auto px-4 sm:px-page-margin py-12 sm:py-16 lg:py-section-lg"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-center">
        {/* Left Statement + Metrics */}
        <Reveal className="lg:col-span-6 flex flex-col gap-5 sm:gap-gutter-lg">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm uppercase tracking-[0.14em] text-light-on-surface-variant">
              About Me · I am
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.06] text-light-on-surface">
              Mohit Sapkal
            </h2>
            <p className="font-headline text-lg sm:text-xl text-light-secondary font-medium tracking-tight">
              Data Analyst &amp; Business Analyst
            </p>
            <div
              aria-hidden="true"
              className="mt-1 h-[3px] w-16 rounded-full bg-accent"
            />
          </div>

          {/* Editorial Focus Descriptors */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-gutter-sm text-label-md text-light-on-surface">
            {PROFILE_META.aboutChips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-high px-3.5 sm:px-gutter-md py-1.5 font-label text-xs sm:text-label-md text-light-on-surface transition-colors duration-state-change hover:border-light-primary"
              >
                {chip}
              </span>
            ))}
          </div>

          <p className="font-body text-sm sm:text-body-md text-light-on-surface-variant text-pretty">
            Pursuing a B.Tech in Artificial Intelligence &amp; Data Science at
            Maharashtra Institute of Technology Aurangabad (2023–2027) with a
            practical focus on Machine Learning and Deep Learning. Certified as
            an AWS Machine Learning Engineer – Associate and Oracle Cloud
            Infrastructure 2025 Generative AI Professional, I build clean SQL
            models, automated Python pipelines, and executive BI dashboards.
          </p>

          {/* Metric Counters */}
          <div className="grid grid-cols-3 gap-3 sm:gap-gutter-lg pt-gutter-sm">
            {PROFILE_META.aboutCounters.map((counter, idx) => (
              <div
                key={counter.label}
                className={`flex flex-col gap-gutter-xs ${
                  idx < PROFILE_META.aboutCounters.length - 1
                    ? 'border-r border-light-outline-variant pr-2 sm:pr-gutter-md'
                    : ''
                }`}
              >
                <AnimatedCounter
                  value={counter.value}
                  className="font-display text-2xl sm:text-headline-lg-mobile lg:text-headline-lg text-light-on-surface tabular-nums"
                />
                <span className="font-body text-xs sm:text-body-sm text-light-on-surface-variant">
                  {counter.label}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-gutter-xs flex flex-wrap items-center gap-3 sm:gap-gutter-md">
            <a
              href="#journey"
              className="group min-h-[46px] w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-3 font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 active:scale-95"
            >
              <span>Explore My Journey</span>
              <ArrowUpRight
                className="w-[18px] h-[18px] transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={PROFILE_META.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group min-h-[46px] w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded-full border border-light-outline-variant bg-light-surface-container-high text-light-on-surface px-gutter-lg py-3 font-label text-label-lg whitespace-nowrap shrink-0 transition-all duration-state-change hover:border-light-primary hover:-translate-y-0.5 active:scale-95"
            >
              <span>LinkedIn Profile</span>
              <ArrowUpRight
                className="w-[18px] h-[18px] transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        {/* Right Editorial Portrait */}
        <Reveal delayMs={120} className="lg:col-span-6">
          <div className="group rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low max-w-md mx-auto lg:ml-auto transition-shadow duration-card-hover hover:shadow-md">
            <SafeImage
              src={PORTFOLIO_IMAGES.aboutPortrait}
              alt="Mohit Sapkal — Data Analyst and Business Analyst"
              className="block w-full h-auto object-cover object-top transition-transform duration-700 ease-surface-enter group-hover:scale-[1.03]"
              fallbackTitle="Mohit Sapkal"
              fallbackSubtitle="B.Tech AI & Data Science"
            />
          </div>
        </Reveal>
      </div>

      {/* Core Expertise Strip */}
      <Reveal
        delayMs={160}
        className="mt-10 sm:mt-section-sm pt-6 sm:pt-gutter-xl border-t border-light-outline-variant"
      >
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-between gap-4 sm:gap-gutter-lg">
          {CORE_EXPERTISE.map((item) => (
            <div
              key={item.id}
              className="group flex items-center gap-2 sm:gap-gutter-sm text-light-on-surface transition-transform duration-state-change hover:-translate-y-0.5"
            >
              <ExpertiseIcon icon={item.icon} />
              <span className="font-headline text-sm sm:text-title-md">
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
