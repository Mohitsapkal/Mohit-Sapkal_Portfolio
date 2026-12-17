export type JourneyCategory = 'education' | 'certification' | 'achievement';
export type JourneyFilter = 'all' | JourneyCategory;

export interface JourneyMilestone {
  id: string;
  category: JourneyCategory;
  categoryLabel: string;
  period: string;
  badge: string;
  title: string;
  summary: string;
  description: string;
  points: string[];
  icon: 'school' | 'badge' | 'database' | 'trophy';
}

export interface ProjectCaseStudy {
  id: string;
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
  heroPortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrAdfsPIjAg6ysKCbDQe8NlmPR65hlW7Y3DV1xUiSZBNbgBcjDQ6rCUvO7sdIOYju0Pq7tFjNiJixoAR7y4qZBva7l3uJVRKNQBRZEImD6FQhFEI_Uczi4ZJnxnUWcxUDAbEmXH5hN9xyxYM8a5LX2kmiwVEF49xTVjfoCORBBx0lTWG-s6_NNvMR-oSGVyLYX4rhC1voqxgtTIGSexeCQWQN5DTiXIWNcOznzUdoxpA3Vgix7rtkg0PUDg',
  aboutPortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrBDoCOGv7k2CkG2oM6LlC-ugUzM2pjzIh4wzHke0g1y4NBddWBx6zZcQjfXhXhD7LARjKGY7KSQWuWvnAYUBBil4VxSrpZZ51c6jTsV0n5CmBSd3IeBlZJKhN-lLS6bqnAXq_YNVvcD4CGx0ciINFAq3c-BMyQl9R6f6lrzu6GFk88LzrPp3b4cUezy9LyrBP2DEf3FiCXXMCxoQ5qzJx_BnB-JpHqWIHHokEH1Bl9Fn_yiGyz4MkmhcKcs3WIJ',
};

export const PROFILE_META = {
  name: 'Mohit Sapkal',
  role: 'Data Analyst & Business Analyst',
  email: 'mohitsapkal41@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/mohitsapkal/',
  githubUrl: 'https://github.com/Mohitsapkal',
  heroCredentials: [
    { value: 'B.Tech', label: 'AI & Data Science' },
    { value: '15+', label: 'BI Dashboards' },
    { value: '85%', label: 'ETL Time Saved' },
  ],
  aboutCounters: [
    { value: '15+', label: 'Dashboards Built' },
    { value: '95%', label: 'Data Accuracy' },
    { value: '4', label: 'Core Case Studies' },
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
    period: '2021 — 2025',
    badge: 'EDUCATION · 2021–2025',
    title: 'B.Tech in Artificial Intelligence & Data Science',
    summary:
      'Focused on statistical modeling, DBMS, Python engineering, and applied machine learning.',
    description:
      'Completed an intensive four-year engineering curriculum bridging computer science, statistical inference, relational databases, and applied machine learning.',
    points: [
      'Core coursework in SQL Database Systems, Probability & Statistics, and Data Mining.',
      'Capstone focus on automated ETL pipelines and conversational BI interfaces (AURA AI).',
      'Mentored peers in Python data cleaning and Power BI dashboard storytelling.',
    ],
    icon: 'school',
  },
  {
    id: 'powerbi',
    category: 'certification',
    categoryLabel: 'Certification',
    period: '2024',
    badge: 'CERTIFICATION · 2024',
    title: 'Microsoft Power BI Data Analyst (PL-300)',
    summary:
      'Star-schema data modeling, DAX time-intelligence, and executive KPI reporting.',
    description:
      'Mastered enterprise BI architecture, star-schema modeling, DAX time-intelligence measures, and row-level security for executive reporting.',
    points: [
      'Built multi-page financial and operational scorecards with drill-through KPIs.',
      'Optimized Power Query M transformations to reduce dataset refresh latency.',
      'Applied clean editorial layout principles for instant executive scannability.',
    ],
    icon: 'badge',
  },
  {
    id: 'sqlpython',
    category: 'certification',
    categoryLabel: 'Certification',
    period: '2023',
    badge: 'CERTIFICATION · 2023',
    title: 'Google Data Analytics & Advanced SQL',
    summary:
      'Window functions, CTE query tuning, exploratory data analysis, and Tableau storytelling.',
    description:
      'Completed hands-on specialization in analytical problem-solving, complex SQL querying, Python data manipulation, and visual storytelling.',
    points: [
      'Wrote analytical queries using CTEs, window functions, and cohort aggregations.',
      'Automated CSV/JSON data hygiene workflows in Python using Pandas and NumPy.',
      'Designed interactive Tableau dashboards for geospatial and trend analysis.',
    ],
    icon: 'database',
  },
  {
    id: 'caseathon',
    category: 'achievement',
    categoryLabel: 'Achievement',
    period: '2024',
    badge: 'ACHIEVEMENT · 2024',
    title: '1st Place — Business Analytics Caseathon',
    summary:
      'Built an end-to-end retail margin & churn diagnostic model under a 24-hour sprint.',
    description:
      'Led a three-member analytics team to diagnose retail margin leakage and customer churn across a 500K-row dataset in 24 hours.',
    points: [
      'Identified top 3 SKU categories driving 68% of promotional margin erosion.',
      'Delivered an executive Power BI deck with actionable pricing recommendations.',
      'Recognized by industry judges for clarity of business problem framing.',
    ],
    icon: 'trophy',
  },
];

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'financial-performance',
    title: 'Financial Performance Analytics Dashboard',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCkLTe812GaVZ8STVHq7VIYVT3DM7PWM0gzVSara3OoXy2dKlaR2TFuf-BAFJ_UmS9NxYpZUaJZ7aU8hBL6576ax-G9Bv_tWUuUuBzX7ypVA1wixmF1X55G1h2YTieDEVCvGZwdSBgRBWlPKb-I4SE-rAR2rU9lhpbr7sS1GfiEUW3iaPfRPJrRn84a5JM52f80os6mP2lafr97n-ZmINSGHFSPJBqn_NbHhyj_5-dE94TjJu8YKsNZY21l',
    imageAlt: 'Financial Performance Analytics Dashboard preview',
    imageLeft: true,
    tags: ['Power BI', 'SQL', 'DAX', 'Excel'],
    businessProblem:
      'Finance leadership lacked a unified view of quarterly revenue variance, gross margin erosion, and regional cost overruns across 12+ fragmented spreadsheets.',
    keyInsights:
      'Identified a 14.2% margin leakage in two underperforming product lines and built dynamic YoY/QoQ DAX measures that cut monthly close reporting from 4 days to 2 hours.',
    githubUrl:
      'https://github.com/Mohitsapkal/Financial-Performance-Analytics-Dashboard',
    metrics: [
      { label: 'Margin Leakage Found', value: '14.2%' },
      { label: 'Close Time Reduced', value: '4d → 2h' },
      { label: 'Consolidated Sources', value: '12+ Sheets' },
    ],
    architectureSummary:
      'Consolidated regional Excel P&L exports into a SQL staging layer, normalized into a star schema with dedicated Date, Product, and Cost-Center dimensions, and powered with time-intelligence DAX.',
    deliverables: [
      'Executive P&L overview with dynamic YoY, QoQ, and budget variance decomposition',
      'Drill-through cost-center waterfall view for regional finance controllers',
      'Automated Power Query M ingestion template eliminating manual copy-paste steps',
    ],
  },
  {
    id: 'road-accident',
    title: 'Road Accident Analytics Dashboard',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBUf0k0zMYK4ONsDlKz4pBc1oRUlyzLSHCT3Pm2BDU6fd59qFhjbmdkWsJiYssJqo20UPH-2DffGH8xGbCGQ_MzIkIwB1iRyVEENuwjwjapoCI1k5r2kp_Ff8xVgwMXZWT5ULYqIKOtAbDxN-PDn2w9rAFyvU-gC-t41bhzKZbtDbWu9UhgLu1cb1vr4HGRTfQYI401bF8lT97wNg-WD5nZ1cMVU_MZyZICbJ158Al4D1f6T4hFPNA2L3nwSHz9',
    imageAlt: 'Road Accident Analytics Dashboard preview',
    imageLeft: false,
    tags: ['Tableau', 'SQL', 'Data Cleaning'],
    businessProblem:
      'Urban transport planners needed to pinpoint high-severity collision corridors and weather/lighting risk factors across 300K+ historical incident records.',
    keyInsights:
      'Uncovered that 62% of severe casualties occurred on single-carriageway junctions during peak evening hours, enabling targeted safety signage recommendations.',
    githubUrl:
      'https://github.com/Mohitsapkal/Road-Accident-Analytics-Dashboard',
    metrics: [
      { label: 'Records Analyzed', value: '300K+' },
      { label: 'High-Risk Corridor Share', value: '62%' },
      { label: 'Risk Dimensions', value: '8 Factors' },
    ],
    architectureSummary:
      'Performed SQL deduplication and categorical standardization across 300,000+ municipal traffic records, then built multi-layered Tableau LOD calculations and spatial corridor heatmaps.',
    deliverables: [
      'Geospatial hotspot map segmented by road class, speed limit, and lighting state',
      'Time-of-day vs. weather severity matrix using Tableau Level-of-Detail expressions',
      'Actionable safety intervention brief prioritized by casualty reduction impact',
    ],
  },
  {
    id: 'automated-etl',
    title: 'Automated ETL Pipeline',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDJSnNAw9djJw8o4JFhPK4DBwls6qQyT_j_GthVNrIl8W5oLqP_e-qSXghea0Wr477DCCqviMZE5I8ct0J_QTh_yuoU8vLdVFN1_ojbPVm15UIsEfzDn1h8Gs-9XoUkTsF_3pTq9xxtwCAiWWEI2H3gTy8NrfhoPATB5RyTgbsfvF7w-JawtYBDCnGMUQYSgsah0PMzJXrRLl_SggZSDS_rTGwfcQEzmjf-kNid7kSb2jT4yRqmQk-2vfuLQqg',
    imageAlt: 'Automated ETL Pipeline architecture preview',
    imageLeft: true,
    tags: ['Python', 'PostgreSQL', 'Pandas', 'SQL'],
    businessProblem:
      'Manual CSV extraction, null-value cleanup, and schema reconciliation caused recurring data delays and human errors before weekly BI refreshes.',
    keyInsights:
      'Engineered a modular Python + SQL pipeline with automated schema validation and deduplication, cutting preparation effort by 85% and ensuring 99.4% data integrity.',
    githubUrl: 'https://github.com/Mohitsapkal/Automated-ETL-Pipeline',
    metrics: [
      { label: 'Prep Effort Saved', value: '85%' },
      { label: 'Data Integrity', value: '99.4%' },
      { label: 'Refresh Cadence', value: 'Automated' },
    ],
    architectureSummary:
      'Built an idempotent Extract-Transform-Load workflow using Python Pandas for type coercion and outlier flagging, followed by parameterized PostgreSQL upserts and audit logging.',
    deliverables: [
      'Schema contract validator rejecting malformed upstream columns before load',
      'Automated null-imputation and composite-key deduplication stage',
      'PostgreSQL analytical views feeding downstream Power BI & Tableau workbooks',
    ],
  },
  {
    id: 'aura-ai',
    title: 'AURA AI',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBTD3ua1-4HshxnX5hh_GCFWw0Hi-l6yQvx-rUQQOd1qYGHBPIGVq8S_DDDc1NSyQuhnBk-vowi2DgK24HrNp7Lqp7hupll_fTqc-mgtLgmdnBZfmBmL0n0mBjNsQoZO3O3d4Fb6Nh4EyLwTvzLCkA_tiEtCE8seLdO793Wxt-ReU9_qy3ZnWfwOCjPcV7s0lQLkLkCBphd73DSFH1sA4l0_V7yZhxR16kjm8LZJ6n_ktJhBu2VH13L',
    imageAlt: 'AURA AI conversational analytics preview',
    imageLeft: false,
    tags: ['Python', 'NLP / LLM', 'SQL', 'Data Viz'],
    businessProblem:
      'Non-technical stakeholders waited days for ad-hoc SQL queries and basic trend summaries from overloaded analytics teams.',
    keyInsights:
      'Built an AI-assisted analytics interface translating plain-English business questions into validated SQL queries and instant visual summaries, accelerating self-serve insights.',
    githubUrl: 'https://github.com/Mohitsapkal/AURA-AI',
    metrics: [
      { label: 'Query Turnaround', value: 'Seconds' },
      { label: 'SQL Validation', value: 'Read-Only' },
      { label: 'Workflow Mode', value: 'Self-Serve' },
    ],
    architectureSummary:
      'Paired schema-aware prompt grounding with strict read-only SQL syntax validation and automated chart-type selection in Python to turn natural-language questions into verified executive summaries.',
    deliverables: [
      'Natural-language to SQL translator with table/column schema context injection',
      'Guardrail parser blocking mutating statements and verifying join keys',
      'Instant visual summary cards paired with transparent underlying SQL inspection',
    ],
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
