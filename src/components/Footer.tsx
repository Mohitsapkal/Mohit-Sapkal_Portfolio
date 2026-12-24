import { ArrowUp, ArrowUpRight, FileText, Mail } from 'lucide-react';
import { FEATURED_PROJECTS, PROFILE_META } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'My Journey', href: '#journey' },
  { label: 'Featured Projects', href: '#projects' },
  { label: 'Technical Stack', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-hero-bg text-on-hero border-t border-hero-border">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-page-margin py-12 sm:py-16">
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-8 sm:pb-10 border-b border-hero-border">
            {/* Brand & Positioning */}
            <div className="sm:col-span-2 lg:col-span-5 flex flex-col gap-3">
              <a
                href="#home"
                className="font-headline text-xl sm:text-headline-sm text-on-hero w-fit hover:text-accent transition-colors duration-state-change"
              >
                {PROFILE_META.name}
              </a>
              <p className="font-label text-label-md text-accent">
                {PROFILE_META.role}
              </p>
              <p className="font-body text-body-sm text-hero-muted max-w-sm text-pretty">
                Transforming operational data into clear SQL models, automated
                Python ETL pipelines, and executive Power BI &amp; Tableau
                dashboards.
              </p>
              <a
                href={`mailto:${PROFILE_META.email}`}
                className="mt-1 inline-flex items-center gap-2 font-body text-body-sm text-on-hero hover:text-accent transition-colors duration-state-change w-fit"
              >
                <Mail className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span>{PROFILE_META.email}</span>
              </a>
            </div>

            {/* Portfolio Navigation */}
            <div className="lg:col-span-3 flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-on-hero">
                Navigation
              </h3>
              <ul className="flex flex-col gap-2">
                {FOOTER_NAV.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="font-body text-body-sm text-hero-muted hover:text-accent transition-colors duration-state-change inline-block py-0.5"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Selected Repositories & Profiles */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-on-hero">
                Connect &amp; Repositories
              </h3>
              <div className="flex flex-col gap-2">
                <a
                  href={PROFILE_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between rounded-sm border border-hero-border bg-hero-surface px-3.5 py-2.5 text-body-sm text-on-hero hover:border-accent transition-colors duration-state-change"
                >
                  <span className="inline-flex items-center gap-2 font-label">
                    <GitHubIcon className="w-4 h-4 shrink-0" />
                    <span>GitHub · @Mohitsapkal</span>
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-hero-muted group-hover:text-accent transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={PROFILE_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between rounded-sm border border-hero-border bg-hero-surface px-3.5 py-2.5 text-body-sm text-on-hero hover:border-accent transition-colors duration-state-change"
                >
                  <span className="inline-flex items-center gap-2 font-label">
                    <LinkedInIcon className="w-4 h-4 shrink-0 text-[#3B9DF8] group-hover:text-accent transition-colors duration-state-change" />
                    <span>LinkedIn · {PROFILE_META.linkedinHandle}</span>
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-hero-muted group-hover:text-accent transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={PROFILE_META.resumePdfUrl}
                  download={PROFILE_META.resumeFileName}
                  className="group inline-flex items-center justify-between rounded-sm border border-hero-border bg-hero-surface px-3.5 py-2.5 text-body-sm text-on-hero hover:border-accent transition-colors duration-state-change"
                >
                  <span className="inline-flex items-center gap-2 font-label">
                    <FileText
                      className="w-4 h-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>Resume (PDF)</span>
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-hero-muted group-hover:text-accent transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="pt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-hero-muted">
                {FEATURED_PROJECTS.map((proj, idx) => (
                  <span key={proj.id} className="inline-flex items-center gap-3">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent transition-colors duration-state-change"
                    >
                      {proj.title.split(' — ')[0]}
                    </a>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <p className="font-body text-body-sm text-hero-muted">
              © 2026 {PROFILE_META.name}. Built with clarity and precision.
            </p>

            <a
              href="#home"
              className="group min-h-[40px] inline-flex items-center gap-1.5 rounded-full border border-hero-border bg-hero-surface px-4 py-1.5 font-label text-label-sm text-on-hero hover:border-accent hover:text-accent transition-all duration-state-change"
            >
              <span>Back to Top</span>
              <ArrowUp
                className="w-3.5 h-3.5 transition-transform duration-state-change group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
