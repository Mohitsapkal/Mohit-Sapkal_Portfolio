import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Database,
  GraduationCap,
  Trophy,
} from 'lucide-react';
import {
  JOURNEY_MILESTONES,
  JourneyFilter,
  JourneyMilestone,
  PROFILE_META,
} from '../data/portfolioData';
import { Reveal } from './Reveal';
import { LinkedInIcon } from './SocialIcons';

const FILTER_TABS: { id: JourneyFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'education', label: 'Education' },
  { id: 'certification', label: 'Certifications' },
];

function MilestoneIcon({ icon }: { icon: JourneyMilestone['icon'] }) {
  const cls = 'w-[22px] h-[22px] text-accent shrink-0';
  switch (icon) {
    case 'school':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'badge':
      return <Award className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'trophy':
      return <Trophy className={cls} aria-hidden="true" />;
  }
}

export function JourneySection() {
  const [activeFilter, setActiveFilter] = useState<JourneyFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(
    JOURNEY_MILESTONES[0].id
  );

  const visibleMilestones = useMemo(() => {
    if (activeFilter === 'all') return JOURNEY_MILESTONES;
    return JOURNEY_MILESTONES.filter((m) => m.category === activeFilter);
  }, [activeFilter]);

  const activeMilestone = useMemo(() => {
    return (
      visibleMilestones.find((m) => m.id === selectedId) ||
      visibleMilestones[0] ||
      JOURNEY_MILESTONES[0]
    );
  }, [visibleMilestones, selectedId]);

  const handleFilterChange = (filter: JourneyFilter) => {
    setActiveFilter(filter);
    const matching =
      filter === 'all'
        ? JOURNEY_MILESTONES
        : JOURNEY_MILESTONES.filter((m) => m.category === filter);
    if (matching.length > 0) {
      setSelectedId(matching[0].id);
    }
  };

  return (
    <section
      id="journey"
      className="bg-light-surface-container-low border-y border-light-outline-variant py-12 sm:py-16 lg:py-section-lg"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-page-margin">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-gutter-lg mb-8 sm:mb-section-sm">
          <div className="flex flex-col gap-gutter-sm max-w-xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              My Journey
            </h2>
            <p className="font-body text-sm sm:text-body-md text-light-on-surface-variant text-pretty">
              Academic foundation in AI &amp; Data Science and verified cloud
              &amp; AI certifications. Select any category or milestone to
              inspect details.
            </p>
          </div>

          {/* Interactive Timeline Filter Tabs */}
          <div
            role="tablist"
            aria-label="Journey milestones filter"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl sm:rounded-full bg-light-surface-container-high border border-light-outline-variant w-full sm:w-fit"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`flex-1 sm:flex-initial min-h-[40px] rounded-xl sm:rounded-full px-3 sm:px-gutter-md py-2 font-label text-xs sm:text-label-md whitespace-nowrap shrink-0 transition-all duration-state-change ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary shadow-xs'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Interactive Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-lg items-start">
          {/* Left: Clickable Timeline Nodes */}
          <Reveal delayMs={80} className="lg:col-span-7 flex flex-col gap-4 sm:gap-gutter-md">
            {visibleMilestones.map((milestone) => {
              const isActive = activeMilestone.id === milestone.id;
              return (
                <button
                  key={milestone.id}
                  type="button"
                  onClick={() => setSelectedId(milestone.id)}
                  className={`group text-left w-full rounded-md bg-light-surface-container-high p-4 sm:p-gutter-lg transition-all duration-card-hover hover:-translate-y-0.5 ${
                    isActive
                      ? 'border-2 border-light-primary shadow-xs'
                      : 'border border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <div className="flex items-start justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <div className="flex flex-wrap items-center gap-gutter-sm">
                        <span
                          className={`font-mono text-mono-sm px-2.5 py-0.5 rounded-full transition-colors duration-state-change ${
                            isActive
                              ? 'text-light-secondary bg-accent'
                              : 'text-light-on-surface bg-light-surface-container'
                          }`}
                        >
                          {milestone.period}
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          {milestone.categoryLabel}
                        </span>
                      </div>
                      <h3 className="font-headline text-title-md sm:text-title-lg text-light-on-surface mt-1">
                        {milestone.title}
                      </h3>
                      {milestone.issuer && (
                        <p className="font-label text-label-sm text-light-on-surface">
                          {milestone.issuer}
                        </p>
                      )}
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {milestone.summary}
                      </p>
                      {milestone.credentialUrl && (
                        <span className="mt-1 inline-flex items-center gap-1 font-label text-xs text-light-secondary">
                          <span>{milestone.credentialLabel || 'Verified Credential'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      )}
                    </div>
                    <ArrowRight
                      className={`w-5 h-5 shrink-0 transition-transform duration-state-change ${
                        isActive
                          ? 'text-light-on-surface translate-x-1'
                          : 'text-light-on-surface-variant group-hover:translate-x-1'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </Reveal>

          {/* Right: Interactive Milestone Inspector Panel (clears floating dock on desktop) */}
          <Reveal delayMs={150} className="lg:col-span-5 lg:sticky lg:top-24">
            <aside className="rounded-md bg-hero-bg text-on-hero p-5 sm:p-gutter-xl border border-hero-border overflow-hidden">
              <div key={activeMilestone.id} className="animate-inspector-swap">
                <div className="flex items-center justify-between gap-gutter-sm mb-gutter-md">
                  <span className="font-mono text-mono-sm bg-accent text-on-accent px-3 py-1 rounded-full">
                    {activeMilestone.badge}
                  </span>
                  <MilestoneIcon icon={activeMilestone.icon} />
                </div>

                <h3 className="font-headline text-xl sm:text-headline-sm text-on-hero mb-1">
                  {activeMilestone.title}
                </h3>

                {activeMilestone.issuer && (
                  <p className="font-label text-label-sm text-accent mb-gutter-sm">
                    {activeMilestone.issuer}
                  </p>
                )}

                <p className="font-body text-sm sm:text-body-md text-hero-muted mb-gutter-lg text-pretty">
                  {activeMilestone.description}
                </p>

                <div className="border-t border-hero-border pt-gutter-md flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-accent">
                    Key Takeaways
                  </span>
                  <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-on-hero">
                    {activeMilestone.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-gutter-sm">
                        <CheckCircle2
                          className="w-4 h-4 text-accent mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-hero-border mt-gutter-lg pt-gutter-md flex flex-col items-start gap-3">
                  {activeMilestone.credentialUrl && (
                    <a
                      href={activeMilestone.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group min-h-[42px] inline-flex items-center gap-2 rounded-full bg-accent text-on-accent px-4 py-2 font-label text-label-sm whitespace-nowrap transition-transform duration-state-change hover:-translate-y-0.5 active:scale-95"
                    >
                      <span>
                        {activeMilestone.credentialLabel || 'Verify Credential'}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                  <a
                    href={PROFILE_META.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-label text-label-sm text-accent hover:underline underline-offset-4 transition-colors duration-state-change"
                  >
                    <LinkedInIcon className="w-4 h-4 shrink-0" />
                    <span>View Certifications &amp; Licenses on LinkedIn</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
