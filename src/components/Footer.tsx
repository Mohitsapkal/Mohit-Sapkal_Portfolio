import { PROFILE_META } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="bg-hero-bg text-on-hero border-t border-hero-border">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-page-margin py-6 sm:py-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-gutter-md text-center sm:text-left">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-gutter-sm">
          <span className="font-headline text-title-md text-on-hero">
            {PROFILE_META.name}
          </span>
          <span className="font-body text-body-sm text-hero-muted">
            — {PROFILE_META.role}
          </span>
        </div>
        <p className="font-body text-body-sm text-hero-muted">
          © 2026 {PROFILE_META.name}. Built with clarity and precision.
        </p>
      </div>
    </footer>
  );
}
