import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Mail, Send } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PROFILE_META.email).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const senderName = name.trim();
    setSubmittedNotice(
      senderName
        ? `Message prepared for Mohit Sapkal. Thank you for reaching out, ${senderName}!`
        : 'Message prepared. Thank you for reaching out!'
    );
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="max-w-[1240px] mx-auto px-4 sm:px-page-margin py-12 sm:py-16 lg:py-section-lg"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-start">
        {/* Left: Direct Links */}
        <Reveal className="lg:col-span-5 flex flex-col gap-5 sm:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Let&apos;s Turn Your Data Into Decisions
            </h2>
            <p className="font-body text-sm sm:text-body-md text-light-on-surface-variant text-pretty">
              Open to Data Analyst, Business Analyst, and BI Developer roles.
              Reach out directly or send a message using the form.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {/* Email with copy button */}
            <div className="rounded-md bg-light-surface-container-high border border-light-outline-variant p-4 sm:p-gutter-md flex flex-wrap items-center justify-between gap-3 transition-colors duration-state-change hover:border-light-primary">
              <div className="flex items-center gap-3 sm:gap-gutter-md min-w-0 flex-1">
                <span className="w-10 h-10 shrink-0 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-on-surface">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="font-label text-label-sm text-light-on-surface-variant block">
                    Email
                  </span>
                  <a
                    href={`mailto:${PROFILE_META.email}`}
                    className="font-headline text-[15px] sm:text-title-md text-light-on-surface hover:underline break-all"
                  >
                    {PROFILE_META.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="min-h-[40px] shrink-0 inline-flex items-center gap-1 rounded-full border border-light-outline-variant px-3.5 py-1.5 font-label text-label-sm text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap transition-all duration-state-change active:scale-95"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-light-success" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <span>Copy</span>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-gutter-md">
              <a
                href={PROFILE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[56px] rounded-md bg-light-surface-container-high border border-light-outline-variant p-4 sm:p-gutter-md flex items-center justify-between gap-gutter-sm transition-all duration-state-change hover:border-light-primary hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 shrink-0 rounded-full bg-light-surface-container-low flex items-center justify-center text-[#0A66C2] transition-colors duration-state-change group-hover:bg-[#0A66C2]/10">
                    <LinkedInIcon className="w-[18px] h-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <span className="font-headline text-title-md text-light-on-surface block">
                      LinkedIn
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant block truncate">
                      {PROFILE_META.linkedinHandle}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-[18px] h-[18px] shrink-0 text-light-on-surface transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={PROFILE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[56px] rounded-md bg-light-surface-container-high border border-light-outline-variant p-4 sm:p-gutter-md flex items-center justify-between gap-gutter-sm transition-all duration-state-change hover:border-light-primary hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 shrink-0 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-on-surface transition-colors duration-state-change group-hover:bg-light-primary/10">
                    <GitHubIcon className="w-[18px] h-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <span className="font-headline text-title-md text-light-on-surface block">
                      GitHub
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant block truncate">
                      @Mohitsapkal
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-[18px] h-[18px] shrink-0 text-light-on-surface transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Right: Contact Form */}
        <Reveal
          delayMs={120}
          className="lg:col-span-7 rounded-lg bg-light-surface-container-high border border-light-outline-variant p-5 sm:p-gutter-lg lg:p-gutter-xl"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ananya Deshmukh"
                  className="w-full min-h-[46px] rounded border border-light-outline-variant bg-light-surface px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant transition-colors duration-state-change focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Work Email
                </span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hiring@company.com"
                    inputMode="email"
                    className="w-full min-h-[46px] rounded border border-light-outline-variant bg-light-surface pl-10 pr-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant transition-colors duration-state-change focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Subject
              </span>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Data Analyst Opportunity / Project Collaboration"
                className="w-full min-h-[46px] rounded border border-light-outline-variant bg-light-surface px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant transition-colors duration-state-change focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Message
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, team, or analytics challenge..."
                className="w-full rounded border border-light-outline-variant bg-light-surface px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant transition-colors duration-state-change focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
              <button
                type="submit"
                className="group min-h-[46px] w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded-full bg-accent text-on-accent px-gutter-xl py-3.5 font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-95"
              >
                <span>Send Message</span>
                <Send
                  className="w-[18px] h-[18px] transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              {submittedNotice && (
                <p
                  role="status"
                  className="font-body text-body-sm text-light-success animate-inspector-swap"
                >
                  {submittedNotice}
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
