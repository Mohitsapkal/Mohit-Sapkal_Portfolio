import heroPortraitImg from '../assets/images/mohit_hero_portrait_1798089786493.jpg';
import loyaltyIqImg from '../assets/images/project_loyaltyiq_1798092466985.jpg';
import bankingFraudImg from '../assets/images/project_banking_fraud_1798092468390.jpg';
import financialBiImg from '../assets/images/project_financial_bi_v2_1798089820066.jpg';
import roadAccidentImg from '../assets/images/project_road_accident_v2_1798089820766.jpg';
import etlPipelineImg from '../assets/images/project_etl_pipeline_1798089780373.jpg';
import auraAiImg from '../assets/images/project_aura_ai_1798089779560.jpg';

export type JourneyCategory = 'education' | 'certification';
export type JourneyFilter = 'all' | JourneyCategory;

export interface JourneyMilestone {
  id: string;
  category: JourneyCategory;
  categoryLabel: string;
  period: string;
  badge: string;
  title: string;
  issuer?: string;
  summary: string;
  description: string;
  points: string[];
  credentialUrl?: string;
  credentialLabel?: string;
  icon: 'school' | 'badge' | 'database' | 'trophy';
}

export interface ProjectCaseStudy {
  id: string;
  order: string;
  dateLabel: string;
  title: string;
  imageUrl: string;
  imageAlt: string;
  imageLeft: boolean;
  tags: string[];
  businessProblem: string;
  keyInsights: string;
  githubUrl: string;
  metrics: { label: string; value: string }[];
  architectureSummary: string;
  deliverables: string[];
}

export interface SecondaryRepoItem {
  id: string;
  order: string;
  title: string;
  tool: string;
  dateLabel: string;
  summary: string;
  githubUrl: string;
}

export interface TechStackItem {
  id: string;
  name: string;
  description: string;
}

export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  icon: 'analytics' | 'insights' | 'query_stats' | 'speed' | 'bar_chart';
}

export const PORTFOLIO_IMAGES = {
  heroPortrait: heroPortraitImg,
  aboutPortrait: '/assets/aistudio/Modern_Office_Portrait_with_Greenery_fba64ffb.png',
};

export const PROFILE_META = {
  name: 'Mohit Sapkal',
  role: 'Data Analyst & Business Analyst',
  email: 'mohitsapkal41@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/mohit-sapkal/',
  linkedinHandle: '/in/mohit-sapkal',
  githubUrl: 'https://github.com/Mohitsapkal',
  resumePdfUrl: '/assets/aistudio/Mohit_Sapkal_Resume_fb56c8ea.pdf',
  resumeFileName: 'Mohit_Sapkal_Resume.pdf',
  aboutCounters: [
    { value: '15+', label: 'Dashboards Built' },
    { value: '95%', label: 'Data Accuracy' },
    { value: '6', label: 'Featured Projects' },
  ],
  aboutChips: [
    'Data Analytics → Strategy',
    'B.Tech AI & Data Science',
    'Open to Opportunities',
  ],
};

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'btech',
    category: 'education',
    categoryLabel: 'Education',
    period: 'Aug 2023 — May 2027',
    badge: 'EDUCATION · AUG 2023–MAY 2027',
    title: 'B.Tech in Artificial Intelligence & Data Science',
    issuer: 'Maharashtra Institute of Technology Aurangabad',
    summary:
      'Grade: 70% · Focused on Machine Learning, Deep Learning & Data Science.',
    description:
      'Pursuing a Bachelor of Technology in Artificial Intelligence and Data Science at Maharashtra Institute of Technology Aurangabad with a practical focus on Machine Learning, Deep Learning, and applied analytics.',
    points: [
      'Institution: Maharashtra Institute of Technology Aurangabad (Grade: 70%).',
      'Core focus areas: Machine Learning, Deep Learning, and applied AI & Data Science.',
      'Hands-on coursework spanning SQL database systems, Python automation, and executive BI dashboards.',
    ],
    icon: 'school',
  },
  {
    id: 'aws-mle',
    category: 'certification',
    categoryLabel: 'License & Certification',
    period: 'AWS · Credly',
    badge: 'CERTIFICATION · AWS',
    title: 'AWS Certified Machine Learning Engineer – Associate',
    issuer: 'Amazon Web Services (AWS)',
    summary:
      'Validated expertise in building, deploying, operating, and monitoring machine learning solutions on AWS.',
    description:
      'Industry-recognized AWS associate certification verifying practical ability to prepare data for ML, train and deploy models, and manage production MLOps workflows on Amazon Web Services.',
    points: [
      'Verified digital badge hosted on Credly and linked on LinkedIn.',
      'Covers data preparation, feature engineering, model training, deployment, and monitoring.',
      'Reinforces scalable cloud ML pipelines alongside SQL and Python analytics workflows.',
    ],
    credentialUrl:
      'https://www.credly.com/badges/f75e1dd6-bbc2-4597-975d-40feb5267e37/linked_in_profile',
    credentialLabel: 'Verify Badge on Credly',
    icon: 'badge',
  },
  {
    id: 'oracle-genai',
    category: 'certification',
    categoryLabel: 'License & Certification',
    period: '2025 · Oracle',
    badge: 'CERTIFICATION · 2025',
    title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
    issuer: 'Oracle Cloud Infrastructure',
    summary:
      'Certified in LLM architecture, prompt engineering, RAG workflows, and OCI Generative AI services.',
    description:
      'Official Oracle 2025 professional certification validating skills in Large Language Models, Retrieval-Augmented Generation (RAG), semantic search, and deploying enterprise Generative AI solutions on OCI.',
    points: [
      'Official shareable credential issued by Oracle University.',
      'Covers LLM fundamentals, fine-tuning, vector databases, and RAG pipelines.',
      'Directly powers conversational analytics projects such as AURA AI.',
    ],
    credentialUrl:
      'https://catalog-education.oracle.com/ords/certview/sharebadge?id=06E2C0304C246745D1DF21B6080FF81214A809D1AF8418958EDF093BD1A9A8FD',
    credentialLabel: 'Verify Badge on Oracle',
    icon: 'database',
  },
];

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'loyaltyiq',
    order: '01',
    dateLabel: 'Dec 2026',
    title: 'LoyaltyIQ — Customer Loyalty & Retention Intelligence',
    imageUrl: loyaltyIqImg,
    imageAlt: 'LoyaltyIQ Customer Loyalty and Retention Intelligence dashboard preview',
    imageLeft: true,
    tags: ['SQL', 'Python', 'Power BI'],
    businessProblem:
      'A retail loyalty program with 3,000 members needed to understand which segments drive revenue, identify members drifting away before churn, and evaluate reward redemption behavior.',
    keyInsights:
      'Champions (25.9% of buyers) generate 63.0% of total revenue. Flagged 429 at-risk members holding 128,454 unredeemed points (Rs.1.31 Cr prior-year spend) and found redeemers spend 6.8x more.',
    githubUrl:
      'https://github.com/Mohitsapkal/LoyaltyIQ-Customer-Loyalty-Retention-Intelligence-Platform',
    metrics: [
      { label: 'Program Members', value: '3,000' },
      { label: 'Champions Revenue', value: '63.0%' },
      { label: 'At-Risk Members', value: '429' },
    ],
    architectureSummary:
      'End-to-end loyalty analytics workflow progressing from raw transactional data to analytical SQL RFM segmentation, Python data preparation, an interactive Power BI dashboard, and a win-back campaign BRD.',
    deliverables: [
      'SQL RFM segmentation & retention cohort analysis scripts',
      'Interactive Power BI loyalty & reward redemption dashboard',
      'Win-back campaign Business Requirements Document (BRD)',
    ],
  },
  {
    id: 'banking-fraud',
    order: '02',
    dateLabel: 'Dec 2026',
    title: 'Banking Fraud Analytics — Unified Financial Risk Lakehouse',
    imageUrl: bankingFraudImg,
    imageAlt: 'Banking Fraud Analytics Azure Medallion Lakehouse architecture preview',
    imageLeft: false,
    tags: ['Azure', 'Databricks', 'PySpark', 'Delta Lake', 'Power BI'],
    businessProblem:
      'Financial institutions need scalable, governed transaction pipelines to detect fraudulent patterns across high-volume banking feeds without brittle manual staging.',
    keyInsights:
      'Designed an end-to-end Azure Data Engineering lakehouse following the Medallion Architecture (Bronze → Silver → Gold) with automated data quality checks, Delta Lake tables, and Power BI risk reporting.',
    githubUrl:
      'https://github.com/Mohitsapkal/Banking-Fraud-Analytics-Data-Engineering',
    metrics: [
      { label: 'Architecture', value: 'Medallion' },
      { label: 'Compute Engine', value: 'PySpark' },
      { label: 'BI Layer', value: 'Power BI' },
    ],
    architectureSummary:
      'Orchestrated with Azure Data Factory and ADLS Gen2, processed using Azure Databricks (PySpark) with Auto Loader and Delta Lake quality checks, served via Azure Synapse Analytics, and visualized in Power BI.',
    deliverables: [
      'Azure Data Factory orchestration pipelines & linked services',
      'Databricks PySpark notebooks implementing Bronze, Silver & Gold layers',
      'Synapse SQL warehouse scripts and Power BI financial risk dashboard',
    ],
  },
  {
    id: 'etl-data-quality',
    order: '03',
    dateLabel: 'Nov 2026',
    title: 'ETL Pipeline with Automated Data Quality Framework',
    imageUrl: etlPipelineImg,
    imageAlt: 'Production-Grade ETL Pipeline architecture preview',
    imageLeft: true,
    tags: ['Python', 'SQL', 'SQLite', 'Data Quality'],
    businessProblem:
      'Multi-source e-commerce transaction feeds suffered from schema mismatches, nulls, and inconsistent records that degraded downstream analytics before weekly reporting.',
    keyInsights:
      'Built a modular, observable Python & SQL ETL pipeline that validates and normalizes incoming feeds, loads into an indexed SQLite warehouse, and runs automated declarative data quality audits on every execution.',
    githubUrl: 'https://github.com/Mohitsapkal/ETL_pipeline_data_quality',
    metrics: [
      { label: 'Quality Audit', value: 'Automated' },
      { label: 'Warehouse', value: 'SQLite' },
      { label: 'Observability', value: 'Logged' },
    ],
    architectureSummary:
      'Modular Extract-Transform-Load architecture in Python 3.10+ with declarative validation rules, indexed relational warehouse loading, and structured execution logging.',
    deliverables: [
      'Multi-source ingestion & normalization pipeline modules',
      'Declarative data quality framework executed on every run',
      'Indexed SQLite analytical warehouse with execution audit logs',
    ],
  },
  {
    id: 'financial-performance',
    order: '04',
    dateLabel: 'Nov 2026',
    title: 'Financial Performance Analytics Dashboard',
    imageUrl: financialBiImg,
    imageAlt: 'Financial Performance Analytics Dashboard preview',
    imageLeft: false,
    tags: ['Python', 'Pandas', 'MySQL', 'SQL', 'Power BI'],
    businessProblem:
      'Raw financial transaction data needed to be modeled into structured relational tables and executive dashboards to track revenue, profitability, and operational performance clearly.',
    keyInsights:
      'Transformed raw financial records using Python Pandas and MySQL analytical SQL transformations, feeding a multi-page interactive Microsoft Power BI executive reporting suite.',
    githubUrl:
      'https://github.com/Mohitsapkal/Financial_Performance_Dashboard',
    metrics: [
      { label: 'Data Prep', value: 'Pandas' },
      { label: 'Database', value: 'MySQL' },
      { label: 'Reporting', value: 'Power BI' },
    ],
    architectureSummary:
      'Python and Pandas preprocessing pipeline loading cleaned financial transactions into MySQL, queried with analytical SQL transformations, and visualized across multi-page Power BI executive views.',
    deliverables: [
      'Structured relational MySQL schema & analytical SQL scripts',
      'Python Pandas data cleaning and transformation workflow',
      'Interactive Microsoft Power BI executive financial dashboard',
    ],
  },
  {
    id: 'aura-ai',
    order: '05',
    dateLabel: 'Nov 2026',
    title: 'AURA AI — Utility Recommendation Architecture',
    imageUrl: auraAiImg,
    imageAlt: 'AURA AI platform interface preview',
    imageLeft: true,
    tags: ['Next.js', 'TypeScript', 'Gemini AI', 'Firebase'],
    businessProblem:
      'Creators, developers, and businesses struggle to evaluate and assemble the right AI tools across a rapidly expanding landscape of utilities and models.',
    keyInsights:
      'Built AURA AI — an intelligent AI discovery engine, benchmark comparator, and automated pipeline builder powered by Next.js, React, TypeScript, Google Gemini, and Firebase.',
    githubUrl:
      'https://github.com/Mohitsapkal/AI-Powered-Utility-Reccomandation-Architecture',
    metrics: [
      { label: 'Frontend', value: 'Next.js' },
      { label: 'AI Engine', value: 'Gemini AI' },
      { label: 'Backend', value: 'Firebase' },
    ],
    architectureSummary:
      'Modern web application built with Next.js, React, and TypeScript integrating Google Gemini for intelligent utility recommendation and Firebase for authentication and cloud persistence.',
    deliverables: [
      'AI discovery and utility recommendation workflow',
      'Benchmark comparison view for evaluating AI tools',
      'Automated pipeline builder with Firebase authentication',
    ],
  },
  {
    id: 'road-accident',
    order: '06',
    dateLabel: 'Aug 2026',
    title: 'Road Accident Analytics Dashboard',
    imageUrl: roadAccidentImg,
    imageAlt: 'Road Accident Analytics Dashboard Tableau preview',
    imageLeft: false,
    tags: ['Tableau', 'Data Analytics', 'Visualization'],
    businessProblem:
      'Road safety analysts needed a centralized view to explore casualty severity, road/weather conditions, vehicle types, and YoY patterns across 660,679 historical accident records.',
    keyInsights:
      'Built an interactive Tableau dashboard enabling year-over-year (CY vs PY) comparison of fatal, serious, and slight casualties across road types, lighting, surface conditions, and geography.',
    githubUrl:
      'https://github.com/Mohitsapkal/Road-Accident-Dashboard-',
    metrics: [
      { label: 'Records Analyzed', value: '660,679' },
      { label: 'Comparison', value: 'CY vs PY' },
      { label: 'Tooling', value: 'Tableau' },
    ],
    architectureSummary:
      'Large-scale visual analytics workbook in Tableau built directly over 660,679 accident records with interactive filters for severity, road class, vehicle type, weather, and urban/rural splits.',
    deliverables: [
      'Executive CY vs PY casualty & accident KPI summary',
      'Interactive breakdown by road type, surface, lighting & weather',
      'Geographic distribution and vehicle-type severity filters',
    ],
  },
];

export const MORE_GITHUB_PROJECTS: SecondaryRepoItem[] = [
  {
    id: 'hr-analytics',
    order: '07',
    title: 'HR Analytics Dashboard',
    tool: 'Python',
    dateLabel: 'Aug 2026',
    summary: 'Workforce & attrition analytics repository.',
    githubUrl: 'https://github.com/Mohitsapkal/HR-Analytics-Dashboard',
  },
  {
    id: 'job-salary',
    order: '08',
    title: 'Job Salary Dashboard',
    tool: 'Tableau',
    dateLabel: 'Aug 2026',
    summary: 'Data science compensation trends by experience, role, and location.',
    githubUrl: 'https://github.com/Mohitsapkal/Job-Salary-Dashboard-',
  },
  {
    id: 'superstore-sales',
    order: '09',
    title: 'United Superstore Sales',
    tool: 'Power BI · DAX',
    dateLabel: 'Jul 2026',
    summary: 'Interactive retail sales performance BI project with Power Query ETL.',
    githubUrl: 'https://github.com/Mohitsapkal/United-Superstore-Sales-',
  },
  {
    id: 'hotel-sales',
    order: '10',
    title: 'Hotel Sales Analysis',
    tool: 'Python · Jupyter',
    dateLabel: 'Feb 2026',
    summary: 'Exploratory analysis of Indian hotel bookings, pricing, and occupancy.',
    githubUrl: 'https://github.com/Mohitsapkal/Hotel-Sales-Analysis',
  },
  {
    id: 'brew-coffee',
    order: '11',
    title: 'BREW Coffee Sales',
    tool: 'Excel',
    dateLabel: 'Feb 2026',
    summary: 'Interactive Excel dashboard tracking hourly sales, footfall, and product mix.',
    githubUrl: 'https://github.com/Mohitsapkal/BREW-Coffee-Sales',
  },
];

export const TECH_STACK: TechStackItem[] = [
  { id: 'sql', name: 'SQL', description: 'CTEs, Window Functions, Modeling' },
  { id: 'python', name: 'Python', description: 'Pandas, NumPy, ETL Automation' },
  { id: 'powerbi', name: 'Power BI', description: 'DAX, Power Query, Star Schema' },
  { id: 'tableau', name: 'Tableau', description: 'Visual Storytelling, Maps, LOD' },
  { id: 'excel', name: 'Excel', description: 'Pivot Tables, XLOOKUP, Macros' },
  { id: 'github', name: 'GitHub', description: 'Version Control, Documentation' },
];

export const CORE_EXPERTISE: ExpertiseItem[] = [
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    description: 'Exploratory analysis, anomaly detection, and cohort behavior modeling.',
    icon: 'analytics',
  },
  {
    id: 'business-intelligence',
    title: 'Business Intelligence',
    description: 'Self-serve semantic models, automated refreshes, and executive scorecards.',
    icon: 'insights',
  },
  {
    id: 'business-analysis',
    title: 'Business Analysis',
    description: 'Translating stakeholder requirements into measurable operational metrics.',
    icon: 'query_stats',
  },
  {
    id: 'kpi-tracking',
    title: 'KPI Tracking',
    description: 'Revenue variance, churn rates, SLA adherence, and margin benchmarks.',
    icon: 'speed',
  },
  {
    id: 'data-visualization',
    title: 'Data Visualization',
    description: 'Clutter-free executive charts built for rapid, unambiguous reading.',
    icon: 'bar_chart',
  },
];
