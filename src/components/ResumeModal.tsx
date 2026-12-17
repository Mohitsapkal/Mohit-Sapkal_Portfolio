import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_TEXT = `MOHIT SAPKAL
Data Analyst & Business Analyst | B.Tech in Artificial Intelligence & Data Science
Email: ${PROFILE_META.email}
LinkedIn: ${PROFILE_META.linkedinUrl}
GitHub: ${PROFILE_META.githubUrl}

EDUCATION
- B.Tech in Artificial Intelligence & Data Science (2021 - 2025)
  Coursework: SQL Database Systems, Probability & Statistics, Data Mining, Machine Learning

TECHNICAL STACK
- Languages & Querying: SQL (CTEs, Window Functions, Star-Schema Modeling), Python (Pandas, NumPy)
- BI & Visualization: Microsoft Power BI (DAX, Power Query M), Tableau (LOD Expressions, Maps), Excel
- Engineering & Collaboration: PostgreSQL, Automated ETL Pipelines, GitHub

CERTIFICATIONS & ACHIEVEMENTS
- Microsoft Power BI Data Analyst (PL-300), 2024
- Google Data Analytics & Advanced SQL, 2023
- 1st Place — Business Analytics Caseathon (2024): Diagnosed retail margin leakage across 500K rows in 24 hours

SELECTED PROJECTS
1. Financial Performance Analytics Dashboard (Power BI, SQL, DAX, Excel)
   - Identified 14.2% margin leakage across two product lines and reduced monthly close reporting from 4 days to 2 hours.
   - Repo: https://github.com/Mohitsapkal/Financial-Performance-Analytics-Dashboard
2. Road Accident Analytics Dashboard (Tableau, SQL, Data Cleaning)
   - Analyzed 300K+ historical incident records; uncovered 62% of severe casualties on single-carriageway evening corridors.
   - Repo: https://github.com/Mohitsapkal/Road-Accident-Analytics-Dashboard
3. Automated ETL Pipeline (Python, PostgreSQL, Pandas, SQL)
   - Engineered automated schema validation and deduplication, cutting prep effort by 85% and achieving 99.4% integrity.
   - Repo: https://github.com/Mohitsapkal/Automated-ETL-Pipeline
4. AURA AI (Python, NLP / LLM, SQL, Data Viz)
   - Built conversational BI interface translating plain-English questions into validated read-only SQL and visual summaries.
   - Repo: https://github.com/Mohitsapkal/AURA-AI
`;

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

  const handleDownload = () => {
    const blob = new Blob([RESUME_TEXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Mohit_Sapkal_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-hero-bg/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-gutter-md animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-light-surface text-light-on-surface rounded-lg border border-light-outline-variant max-w-xl w-full max-h-[90dvh] overflow-y-auto p-5 sm:p-gutter-xl flex flex-col gap-gutter-md animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div>
            <h3
              id="resume-modal-title"
              className="font-headline text-xl sm:text-headline-sm text-light-on-surface"
            >
              Mohit Sapkal — Resume
            </h3>
            <p className="font-body text-xs sm:text-body-sm text-light-on-surface-variant">
              Data Analyst &amp; Business Analyst · B.Tech AI &amp; Data Science
            </p>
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

        <div className="flex flex-col gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
          <p>
            <strong className="text-light-on-surface">Education:</strong> B.Tech
            in Artificial Intelligence &amp; Data Science (2021–2025)
          </p>
          <p>
            <strong className="text-light-on-surface">Technical Stack:</strong>{' '}
            SQL, Python (Pandas, NumPy), Power BI (DAX), Tableau, Excel, GitHub
          </p>
          <p>
            <strong className="text-light-on-surface">Certifications:</strong>{' '}
            Microsoft Power BI Data Analyst (PL-300), Google Data Analytics &amp;
            Advanced SQL
          </p>
          <p>
            <strong className="text-light-on-surface">Core Highlights:</strong>{' '}
            Financial Performance Dashboard, Road Accident Analytics, Automated
            ETL Pipeline (85% time saved), AURA AI.
          </p>
        </div>

        <div className="pt-gutter-sm flex flex-wrap items-center justify-end gap-gutter-sm">
          <button
            type="button"
            onClick={handleDownload}
            className="min-h-[44px] inline-flex items-center gap-gutter-xs rounded-full border border-light-outline-variant bg-light-surface-container-high text-light-on-surface px-gutter-md py-2.5 font-label text-label-lg whitespace-nowrap shrink-0 hover:border-light-primary transition-all duration-state-change active:scale-95"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Resume</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-2.5 font-label text-label-lg whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-state-change active:scale-95"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
