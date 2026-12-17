import { MouseEvent, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, FileText, Mail, Menu, X } from 'lucide-react';
import { PORTFOLIO_IMAGES, PROFILE_META } from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { AnimatedCounter } from './AnimatedCounter';

interface HeroSectionProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('#home');
  const [spotlight, setSpotlight] = useState({ x: 32, y: 42 });
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(Math.max(y / docHeight, 0), 1));
      }

      const sections = NAV_LINKS.map((l) => l.href.slice(1));
      let current = '#home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = `#${id}`;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleHeroMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x: xPct, y: yPct });
  };

  return (
    <div
      id="home"
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      className="relative bg-hero-bg text-on-hero overflow-x-clip lg:min-h-[min(100vh,920px)] lg:flex lg:flex-col lg:justify-center"
    >
      {/* Subtle Interactive Ambient Architectural Grid & Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-grid-pattern opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(640px circle at ${spotlight.x}% ${spotlight.y}%, rgba(200, 238, 99, 0.085), transparent 60%)`,
        }}
      />

      {/* Top Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 z-50 h-[2px] pointer-events-none"
      >
        <div
          className="h-full bg-accent origin-left transition-transform duration-75 ease-out will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Floating Black & Transparent Glass Dock Navbar */}
      <header className="fixed top-3 sm:top-4 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none">
        <div className="max-w-[1040px] mx-auto pointer-events-auto">
          <div
            className={`flex items-center justify-between gap-3 md:gap-4 lg:gap-8 rounded-full px-4 sm:px-5 lg:px-6 py-2 sm:py-2.5 backdrop-blur-xl transition-all duration-300 ${
              isScrolled
                ? 'bg-black/75 border border-white/20 shadow-[0_16px_44px_-12px_rgba(0,0,0,0.75)]'
                : 'bg-black/50 border border-white/12 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.55)]'
            }`}
          >
            <a
              href="#home"
              className="inline-flex items-center gap-gutter-sm group whitespace-nowrap shrink-0 transition-opacity duration-state-change hover:opacity-90"
            >
              <span className="font-headline text-base sm:text-title-md text-on-hero">
                {PROFILE_META.name}
              </span>
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-3.5 lg:gap-7"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`relative font-label text-[13px] lg:text-label-md whitespace-nowrap shrink-0 py-1 transition-colors duration-state-change after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-accent after:origin-left after:transition-transform after:duration-200 ${
                      isActive
                        ? 'text-on-hero after:scale-x-100'
                        : 'text-hero-muted hover:text-on-hero after:scale-x-0 hover:after:scale-x-100'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-gutter-sm shrink-0">
              <a
                href="#contact"
                className="hidden sm:inline-flex items-center gap-gutter-xs rounded-full border border-white/15 bg-white/5 px-3.5 lg:px-gutter-md py-1.5 font-label text-[13px] lg:text-label-md text-on-hero whitespace-nowrap shrink-0 transition-all duration-state-change hover:border-accent hover:text-accent hover:bg-white/10 active:scale-95"
              >
                Contact Now
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 bg-white/5 text-on-hero hover:border-accent transition-colors duration-state-change"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Black & Transparent Dock Drawer */}
          {mobileMenuOpen && (
            <nav
              aria-label="Mobile navigation"
              className="md:hidden mt-2 rounded-md bg-black/85 backdrop-blur-xl border border-white/15 p-3 flex flex-col gap-1 shadow-[0_16px_44px_-12px_rgba(0,0,0,0.75)] animate-inspector-swap"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`min-h-[44px] flex items-center px-3 rounded font-label text-label-lg transition-colors duration-state-change ${
                      isActive
                        ? 'text-accent bg-white/10'
                        : 'text-hero-muted hover:text-on-hero hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center px-3 rounded font-label text-label-lg text-accent hover:bg-white/5"
              >
                Contact Now
              </a>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Foreground Editorial Content */}
      <section className="relative z-10 w-full max-w-[1240px] mx-auto px-4 sm:px-page-margin pt-28 sm:pt-32 lg:pt-40 pb-8 lg:pb-24">
        <div className="lg:w-[50%] flex flex-col gap-5 sm:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <div className="overflow-hidden">
              <p
                style={{ animationDelay: '60ms' }}
                className="font-body text-base sm:text-body-lg text-hero-muted animate-mask-up"
              >
                Hey there, I&apos;m
              </p>
            </div>

            <h1 className="font-display text-[44px] leading-[1.1] tracking-[-1.2px] sm:text-display-lg sm:leading-[1.08] lg:text-display-xl lg:leading-[80px] text-on-hero text-balance">
              <span className="block overflow-hidden">
                <span
                  style={{ animationDelay: '130ms' }}
                  className="block animate-mask-up"
                >
                  Mohit
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span
                  style={{ animationDelay: '210ms' }}
                  className="block animate-mask-up"
                >
                  Sapkal
                </span>
              </span>
            </h1>

            <div className="overflow-hidden">
              <p
                style={{ animationDelay: '300ms' }}
                className="inline-block font-headline text-lg sm:text-title-lg text-accent animate-mask-up"
              >
                {PROFILE_META.role}
              </p>
              <div
                style={{ animationDelay: '440ms' }}
                className="h-[1.5px] w-24 bg-accent/70 mt-2 animate-rule-x"
              />
            </div>
          </div>

          <p
            style={{ animationDelay: '360ms' }}
            className="font-body text-base sm:text-body-lg text-hero-muted max-w-md text-pretty animate-hero-enter"
          >
            Transforming Data into Actionable Business Insights through clean
            SQL architecture, automated Python pipelines, and executive BI
            dashboards.
          </p>

          {/* Hero CTAs with Dual-Arrow Kinetic Hover */}
          <div
            style={{ animationDelay: '430ms' }}
            className="flex flex-col xs:flex-row sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-gutter-md pt-gutter-xs animate-hero-enter"
          >
            <a
              href="#projects"
              className="group min-h-[46px] inline-flex items-center justify-center gap-gutter-sm rounded-full bg-accent text-on-accent px-gutter-lg py-3 font-label text-label-lg whitespace-nowrap shrink-0 transition-all duration-state-change ease-state-change hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-8px_rgba(200,238,99,0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-95"
            >
              <span>View Projects</span>
              <span className="relative w-[18px] h-[18px] overflow-hidden inline-flex items-center justify-center">
                <ArrowUpRight
                  className="w-[18px] h-[18px] transition-transform duration-200 ease-surface-enter group-hover:translate-x-5 group-hover:-translate-y-5"
                  aria-hidden="true"
                />
                <ArrowUpRight
                  className="w-[18px] h-[18px] absolute -translate-x-5 translate-y-5 transition-transform duration-200 ease-surface-enter group-hover:translate-x-0 group-hover:translate-y-0"
                  aria-hidden="true"
                />
              </span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="group min-h-[46px] inline-flex items-center justify-center gap-gutter-sm rounded-full border border-hero-border bg-hero-surface text-on-hero px-gutter-lg py-3 font-label text-label-lg whitespace-nowrap shrink-0 transition-all duration-state-change ease-state-change hover:border-accent hover:text-accent hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-95"
            >
              <FileText
                className="w-[18px] h-[18px] transition-transform duration-state-change group-hover:-rotate-6"
                aria-hidden="true"
              />
              <span>Download Resume</span>
            </button>
          </div>

          {/* Bottom Credential Strip with Expanding Hairline Rules */}
          <div
            style={{ animationDelay: '500ms' }}
            className="relative pt-5 sm:pt-gutter-lg mt-gutter-xs sm:mt-gutter-sm grid grid-cols-3 gap-3 sm:gap-gutter-md max-w-lg animate-hero-enter"
          >
            <div
              aria-hidden="true"
              style={{ animationDelay: '480ms' }}
              className="absolute top-0 inset-x-0 h-[1px] bg-hero-border animate-rule-x"
            />
            {PROFILE_META.heroCredentials.map((cred) => (
              <div
                key={cred.label}
                className="flex flex-col gap-gutter-xs transition-transform duration-state-change hover:-translate-y-0.5"
              >
                <AnimatedCounter
                  value={cred.value}
                  className="font-headline text-base sm:text-title-lg text-on-hero tabular-nums"
                />
                <span className="font-body text-xs sm:text-body-sm text-hero-muted">
                  {cred.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Right-Side Full-Height Hero Background Portrait (Static, Permanently Anchored) */}
      <div className="relative w-full h-[440px] sm:h-[540px] lg:h-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-[55%] z-[1] overflow-hidden bg-hero-bg">
        <SafeImage
          src={PORTFOLIO_IMAGES.heroPortrait}
          alt="Mohit Sapkal — Data Analyst and Business Analyst"
          eager
          className="block w-full h-full object-cover object-[center_15%]"
          fallbackTitle="Mohit Sapkal"
          fallbackSubtitle="Data Analyst & Business Analyst"
          darkFallback
        />

        {/* Seamless Left, Top & Bottom Blends into Hero Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-hero-bg via-hero-bg/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-hero-bg/50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-hero-bg via-hero-bg/30 to-transparent"
        />

        {/* Floating Social Rail */}
        <div className="flex flex-row sm:flex-col gap-gutter-sm absolute right-4 bottom-4 sm:right-6 sm:bottom-6 z-20 bg-hero-bg/90 border border-hero-border rounded-full p-1.5 backdrop-blur-xs">
          <a
            href={PROFILE_META.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mohit Sapkal LinkedIn"
            className="w-10 h-10 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-on-hero hover:bg-accent hover:text-on-accent transition-all duration-state-change hover:scale-110"
          >
            <span className="font-mono text-mono-sm">in</span>
          </a>
          <a
            href={PROFILE_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mohit Sapkal GitHub"
            className="w-10 h-10 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-on-hero hover:bg-accent hover:text-on-accent transition-all duration-state-change hover:scale-110"
          >
            <span className="font-mono text-mono-sm">gh</span>
          </a>
          <a
            href="#contact"
            aria-label="Email Mohit Sapkal"
            className="w-10 h-10 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-on-hero hover:bg-accent hover:text-on-accent transition-all duration-state-change hover:scale-110"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
