import { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import resumePreviewImg from '../assets/images/mohit_resume_preview.png';
import { PROFILE_META } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-hero-bg/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-gutter-md animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-light-surface text-light-on-surface rounded-lg border border-light-outline-variant max-w-3xl w-full max-h-[92dvh] overflow-hidden p-4 sm:p-gutter-lg flex flex-col gap-4 animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-3 sm:pb-gutter-sm shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 shrink-0 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-on-surface">
              <FileText className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3
                id="resume-modal-title"
                className="font-headline text-lg sm:text-headline-sm text-light-on-surface truncate"
              >
                Mohit Sapkal — Resume (PDF)
              </h3>
              <p className="font-body text-xs sm:text-body-sm text-light-on-surface-variant truncate">
                Data Analyst &amp; Business Analyst · B.Tech AI &amp; Data Science
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="w-11 h-11 shrink-0 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Crisp Resume Preview (backed by real downloadable PDF) */}
        <div className="flex-1 min-h-0 overflow-y-auto rounded-md border border-light-outline-variant bg-light-surface-container-low p-2 sm:p-4">
          <div className="mx-auto max-w-[700px] bg-white rounded-xs shadow-sm overflow-hidden border border-light-outline-variant/60">
            <img
              src={resumePreviewImg}
              alt="Mohit Sapkal Resume PDF preview"
              className="block w-full h-auto"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="shrink-0 pt-1 flex flex-wrap items-center justify-between gap-3">
          <a
            href={PROFILE_META.resumePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-high text-light-on-surface px-4 py-2 font-label text-label-md whitespace-nowrap shrink-0 hover:border-light-primary transition-colors duration-state-change"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            <span>Open PDF</span>
          </a>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE_META.resumePdfUrl}
              download={PROFILE_META.resumeFileName}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-accent text-on-accent px-5 py-2.5 font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change hover:-translate-y-0.5 active:scale-95"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 font-label text-label-lg whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-state-change active:scale-95"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
