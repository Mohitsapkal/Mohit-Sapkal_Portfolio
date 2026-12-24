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
- Bachelor of Technology — Artificial Intelligence and Data Science (Aug 2023 - May 2027)
  Maharashtra Institute of Technology Aurangabad | Grade: 70%
  Skills: Machine Learning, Deep Learning, Data Analytics, Python, SQL

TECHNICAL STACK
- Languages & Querying: SQL (CTEs, Window Functions, Star-Schema Modeling), Python (Pandas, NumPy)
- BI & Visualization: Microsoft Power BI (DAX, Power Query M), Tableau (LOD Expressions, Maps), Excel
- AI, ML & Cloud: AWS Machine Learning, Oracle Cloud Generative AI, PostgreSQL, Automated ETL, GitHub

LICENSES & CERTIFICATIONS
- AWS Certified Machine Learning Engineer – Associate
  Verify: https://www.credly.com/badges/f75e1dd6-bbc2-4597-975d-40feb5267e37/linked_in_profile
- Oracle Cloud Infrastructure 2025 Certified Generative AI Professional
  Verify: https://catalog-education.oracle.com/ords/certview/sharebadge?id=06E2C0304C246745D1DF21B6080FF81214A809D1AF8418958EDF093BD1A9A8FD

SELECTED PROJECTS (GITHUB SEQUENCE)
1. LoyaltyIQ — Customer Loyalty & Retention Intelligence Platform (SQL, Python, Power BI)
   - 3,000 members analyzed; Champions (25.9%) drive 63.0% of revenue; 429 at-risk members flagged.
   - Repo: https://github.com/Mohitsapkal/LoyaltyIQ-Customer-Loyalty-Retention-Intelligence-Platform
2. Banking Fraud Analytics — Unified Financial Risk Lakehouse (Azure, Databricks, PySpark, Delta Lake, Power BI)
   - Medallion Architecture (Bronze → Silver → Gold) orchestrated via Azure Data Factory and Synapse.
   - Repo: https://github.com/Mohitsapkal/Banking-Fraud-Analytics-Data-Engineering
3. ETL Pipeline with Automated Data Quality Framework (Python, SQL, SQLite)
   - Modular multi-source ETL pipeline with declarative data quality audits on every run.
   - Repo: https://github.com/Mohitsapkal/ETL_pipeline_data_quality
4. Financial Performance Analytics Dashboard (Python, Pandas, MySQL, Power BI)
   - Relational SQL transformations driving executive Power BI financial performance reporting.
   - Repo: https://github.com/Mohitsapkal/Financial_Performance_Dashboard
5. AURA AI — Utility Recommendation Architecture (Next.js, TypeScript, Gemini AI, Firebase)
   - AI discovery engine, benchmark comparator, and automated pipeline builder.
   - Repo: https://github.com/Mohitsapkal/AI-Powered-Utility-Reccomandation-Architecture
6. Road Accident Analytics Dashboard (Tableau)
   - Interactive Tableau analysis across 660,679 historical road-accident records (CY vs PY).
   - Repo: https://github.com/Mohitsapkal/Road-Accident-Dashboard-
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
            in Artificial Intelligence &amp; Data Science — Maharashtra
            Institute of Technology Aurangabad (Aug 2023–May 2027 · Grade: 70%)
          </p>
          <p>
            <strong className="text-light-on-surface">Technical Stack:</strong>{' '}
            SQL, Python (Pandas, NumPy), Power BI (DAX), Tableau, Excel, GitHub
          </p>
          <p>
            <strong className="text-light-on-surface">
              Licenses &amp; Certifications:
            </strong>{' '}
            <a
              href="https://www.credly.com/badges/f75e1dd6-bbc2-4597-975d-40feb5267e37/linked_in_profile"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-light-on-surface"
            >
              AWS Certified Machine Learning Engineer – Associate
            </a>
            ,{' '}
            <a
              href="https://catalog-education.oracle.com/ords/certview/sharebadge?id=06E2C0304C246745D1DF21B6080FF81214A809D1AF8418958EDF093BD1A9A8FD"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-light-on-surface"
            >
              Oracle Cloud Infrastructure 2025 Certified Generative AI
              Professional
            </a>
          </p>
          <p>
            <strong className="text-light-on-surface">Featured Projects:</strong>{' '}
            LoyaltyIQ, Banking Fraud Lakehouse, ETL Data Quality Pipeline,
            Financial Performance Dashboard, AURA AI, Road Accident Analytics.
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
