/**
 * ============================================================================
 * SITE DATA — single source of truth
 * ============================================================================
 * Everything editable about Prashant Kumar Rai's personal brand lives in this
 * file. Update values here and the entire site updates. No component hardcodes
 * personal information.
 * ============================================================================
 */

import { withBasePath } from "@/lib/site-url";

export const siteConfig = {
  name: "Prashant Kumar Rai",
  professionalName: "Prashant",
  role: "Power BI Developer",
  roles: [
    "Power BI Developer",
    "Microsoft Fabric Developer",
    "SQL Server Developer",
    "Data Analyst",
    "BI Reporting Analyst",
  ],
  location: "Noida, Delhi NCR, India",
  email: "prashant.2.eng@gmail.com",
  /** Editable — replace with the real phone number in international format. */
  phone: "+91-8960188722",
  phoneDisplay: "+91 89601 88722",
  /** LinkedIn profile — shared across the hero, navbar, footer, contact card and JSON-LD. */
  linkedin:
    "https://www.linkedin.com/in/prashant-kumar-rai-023b20193?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  /** GitHub profile — public repositories and code samples. */
  github: "https://github.com/PrashantRai25",
  /** Placeholder — replace with the real number in international format. */
  whatsapp: "https://wa.me/918960188722",
  /** Public path of the resume PDF (basePath-aware). Replace the file in /public. */
  resumeUrl: withBasePath("/resume.pdf"),
  /** Portfolio photographs (basePath-aware). */
  photos: {
    portrait: withBasePath("/images/prashant-portrait.jpg"),
    secondary: withBasePath("/images/prashant-portrait-2.jpg"),
  },
  availability: {
    status: "Available for new opportunities",
    detail: "Open to full-time BI roles and freelance dashboard projects",
  },
  description:
    "Power BI Developer building interactive dashboards, semantic models, DAX measures and SQL Server reporting solutions for finance, sales, manufacturing and payments teams.",
  longDescription:
    "I am a Power BI Developer with 4+ years of professional experience across finance, sales, manufacturing and payments reporting. I build interactive dashboards and semantic models with DAX and Power Query, design and optimise SQL Server data layers, and deploy reporting through Microsoft Fabric workspaces with scheduled refresh, gateways and row-level security. My focus is simple: accurate data, models people can trust, and dashboards that answer business questions instead of just displaying numbers.",
  keywords: [
    "Power BI Developer",
    "Microsoft Fabric Developer",
    "DAX Developer",
    "Power Query Developer",
    "SQL Server Developer",
    "Data Analyst India",
    "Business Intelligence Developer",
  ],
} as const;

export type SocialLink = {
  label: string;
  href: string;
  icon: "linkedin" | "github" | "whatsapp" | "mail" | "phone";
};

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: siteConfig.linkedin, icon: "linkedin" },
  { label: "GitHub", href: siteConfig.github, icon: "github" },
  { label: "WhatsApp", href: siteConfig.whatsapp, icon: "whatsapp" },
  { label: "Phone", href: `tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`, icon: "phone" },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: "mail" },
];

/* -------------------------------------------------------------------------- */
/*  Skills                                                                     */
/* -------------------------------------------------------------------------- */

export type Proficiency = "Advanced" | "Proficient" | "Working";

export type Skill = {
  name: string;
  /** Key into the tech icon registry (see components/tech-icon.tsx) */
  icon: string;
  /** Optional hex override for the brand colour of the icon */
  color?: string;
  /** Self-assessed working depth — adjust freely. */
  level: Proficiency;
};

export type SkillGroup = {
  id: string;
  title: string;
  accent: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "powerbi",
    title: "Power BI Development",
    accent: "#F2C811",
    skills: [
      { name: "Power BI Desktop", icon: "powerbi", color: "#F2C811", level: "Advanced" },
      { name: "Report Development", icon: "powerbi", color: "#F2C811", level: "Advanced" },
      { name: "Dashboard Design", icon: "dashboard", color: "#F2C811", level: "Advanced" },
      { name: "DAX Measures", icon: "dax", color: "#EFB118", level: "Advanced" },
      { name: "Power Query (M)", icon: "powerquery", color: "#3A6FE0", level: "Advanced" },
      { name: "Semantic Data Modelling", icon: "model", color: "#8B5CF6", level: "Proficient" },
      { name: "Drill-Through & Slicers", icon: "filter", color: "#22D3EE", level: "Proficient" },
      { name: "KPI Reporting", icon: "kpi", color: "#38BDF8", level: "Proficient" },
    ],
  },
  {
    id: "service",
    title: "Power BI Service & Gateways",
    accent: "#38BDF8",
    skills: [
      { name: "Workspaces", icon: "layers", color: "#38BDF8", level: "Proficient" },
      { name: "Semantic Models / Datasets", icon: "database", color: "#38BDF8", level: "Proficient" },
      { name: "Scheduled Refresh", icon: "refresh", color: "#22D3EE", level: "Proficient" },
      { name: "On-Premises Gateway", icon: "gateway", color: "#818CF8", level: "Proficient" },
      { name: "Refresh Monitoring", icon: "monitor", color: "#A78BFA", level: "Working" },
      { name: "Row-Level Security (RLS)", icon: "security", color: "#34D399", level: "Proficient" },
      { name: "Dataflows", icon: "workflow", color: "#818CF8", level: "Working" },
    ],
  },
  {
    id: "fabric",
    title: "Microsoft Fabric",
    accent: "#8B5CF6",
    skills: [
      { name: "Fabric Fundamentals", icon: "fabric", color: "#8B5CF6", level: "Working" },
      { name: "Workspace & Platform Concepts", icon: "layers", color: "#A78BFA", level: "Working" },
      { name: "Lakehouse & Data Platform", icon: "database", color: "#C084FC", level: "Working" },
    ],
  },
  {
    id: "sql",
    title: "SQL Server Development",
    accent: "#CC2927",
    skills: [
      { name: "T-SQL Queries", icon: "sqlserver", color: "#CC2927", level: "Advanced" },
      { name: "Views & CTEs", icon: "table", color: "#E74C3C", level: "Advanced" },
      { name: "Joins & Subqueries", icon: "braces", color: "#F97316", level: "Advanced" },
      { name: "Stored Procedures", icon: "procedure", color: "#FB923C", level: "Proficient" },
      { name: "Data Validation & Reconciliation", icon: "security", color: "#34D399", level: "Advanced" },
    ],
  },
  {
    id: "analytics",
    title: "SQL Performance & Analytics",
    accent: "#F59E0B",
    skills: [
      { name: "Indexing Fundamentals", icon: "database", color: "#F59E0B", level: "Proficient" },
      { name: "Query Optimization", icon: "gauge", color: "#FBBF24", level: "Proficient" },
      { name: "ROW_NUMBER / RANK / DENSE_RANK", icon: "ranking", color: "#F97316", level: "Advanced" },
      { name: "Aggregations & Ranking Logic", icon: "chart", color: "#38BDF8", level: "Advanced" },
    ],
  },
  {
    id: "python",
    title: "Python & Data Handling",
    accent: "#22D3EE",
    skills: [
      { name: "Python Fundamentals", icon: "python", color: "#3776AB", level: "Working" },
      { name: "Pandas", icon: "pandas", color: "#150458", level: "Working" },
      { name: "Data Handling & Analysis", icon: "table", color: "#22D3EE", level: "Working" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Experience                                                                 */
/* -------------------------------------------------------------------------- */

export type Experience = {
  id: string;
  company: string;
  role: string;
  /** Editable — periods taken from the resume; refine whenever confirmed. */
  period: string;
  location: string;
  /** Short factual summary. Editable. */
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experiences: Experience[] = [
  {
    id: "webtel",
    company: "Webtel Electrosoft Pvt. Ltd.",
    role: "Power BI Developer",
    period: "Dec 2025 — Present",
    location: "India",
    summary:
      "Develops and maintains Power BI reports and semantic models for business stakeholders, covering report development, dashboard design and deployment through the Power BI Service.",
    highlights: [
      "Built and enhanced interactive Power BI reports and dashboards for business stakeholders.",
      "Wrote DAX measures and modelled data in Power Query and semantic models for reporting.",
      "Configured and monitored scheduled refresh and managed workspaces in the Power BI Service.",
      "Applied row-level security so users only see the data relevant to their role.",
      "Validated report figures against source data to keep reporting accurate.",
      "Worked with the broader Microsoft Fabric platform for the data workspace.",
    ],
    stack: ["Power BI", "DAX", "Power Query", "Fabric", "SQL Server", "RLS"],
  },
  {
    id: "market99",
    company: "Market 99",
    role: "Senior Executive — Power BI",
    period: "Apr 2025 — Nov 2025",
    location: "Delhi, India",
    summary:
      "Delivered KPI-driven reporting across business functions, designing dashboards and drill-down analytics backed by SQL Server data.",
    highlights: [
      "Developed KPI-driven interactive reports with drill-down navigation for business reviews.",
      "Designed dashboards that translated raw operational data into decision-ready insights.",
      "Created ranking and segmentation logic using ROW_NUMBER, RANK and DENSE_RANK.",
      "Partnered with business stakeholders to clarify reporting requirements and refine outputs.",
      "Supported data validation to confirm report numbers matched operational records.",
    ],
    stack: ["Power BI", "DAX", "SQL Server", "Reporting"],
  },
  {
    id: "seb",
    company: "SEB Administration Pvt. Ltd.",
    role: "Data Analyst",
    period: "Sep 2022 — Jul 2024",
    location: "Noida, India",
    summary:
      "Worked with operational and administration data — building SQL logic for analysis, reconciliation and reporting requirements across business functions.",
    highlights: [
      "Wrote SQL queries, views and stored procedures to analyse operational and administration data.",
      "Supported data reconciliation between source systems and reported figures.",
      "Prepared regular reporting packs and summary analysis for business stakeholders.",
      "Built the SQL foundations that later supported Power BI semantic models.",
      "Validated data quality issues and worked with source teams on corrections.",
    ],
    stack: ["SQL Server", "T-SQL", "Data Analysis", "Reporting"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Live Dashboards (Power BI)                                                  */
/* -------------------------------------------------------------------------- */

export type Dashboard = {
  id: string;
  title: string;
  category: string;
  description: string;
  /** Power BI "view" share link supplied by the client. */
  url: string;
  /** Metric chips shown on the card. */
  metrics: string[];
  gradient: [string, string];
};

export const dashboards: Dashboard[] = [
  {
    id: "payment-analysis",
    title: "Payment Dashboard",
    category: "Payment",
    description:
      "Payment analysis across online, cheque and cash modes with amount trends over month, top branches and companies by value, and slicing by fiscal year, quarter, executive and product.",
    url: "https://app.powerbi.com/view?r=eyJrIjoiNmQwMmMzZDItMzU4NC00YmM3LWJkZTItZjJlMGJjNDdjYmY3IiwidCI6ImM2M2Q3YTg0LWZiY2QtNGI0NC1hOTZmLWNkNjM4ZDg4YzE1MSJ9",
    metrics: ["Payment Mix", "Amount Trend", "Top Branches"],
    gradient: ["#22D3EE", "#1D4ED8"],
  },
  {
    id: "manufacturing-efficiency",
    title: "Manufacturing Dashboard",
    category: "Manufacturing",
    description:
      "Production and efficiency reporting covering output over time, machine and product-type breakdowns, shift-wise production, defect rate, downtime and average efficiency.",
    url: "https://app.powerbi.com/view?r=eyJrIjoiMGJmMDgzOWUtZWRmMC00ZDQxLTk3MTMtYzQyYWQxNTJkNzIwIiwidCI6ImM2M2Q3YTg0LWZiY2QtNGI0NC1hOTZmLWNkNjM4ZDg4YzE1MSJ9",
    metrics: ["Production", "Defect %", "Downtime"],
    gradient: ["#8B5CF6", "#4C1D95"],
  },
  {
    id: "sales-performance",
    title: "Sales Dashboard",
    category: "Sales",
    description:
      "End-to-end sales reporting with dedicated revenue, product, return and customer analysis pages for tracking growth, product mix, returns and customer contribution.",
    url: "https://app.powerbi.com/view?r=eyJrIjoiODRlZmNiMzgtMzE4MS00MTkyLThkMjgtOGE3ZDA0MTBiNTZjIiwidCI6ImM2M2Q3YTg0LWZiY2QtNGI0NC1hOTZmLWNkNjM4ZDg4YzE1MSJ9",
    metrics: ["Revenue", "Product Mix", "Returns"],
    gradient: ["#F59E0B", "#B45309"],
  },
  {
    id: "finance-performance",
    title: "Finance Dashboard",
    category: "Finance",
    description:
      "P&L, income statement and balance sheet reporting with revenue, COGS, gross and net profit benchmarked against last year, plus assets, liabilities and expense analysis.",
    url: "https://app.powerbi.com/view?r=eyJrIjoiZjMzNmI1YTItMjQ1YS00Y2VmLTliMzctY2QyOTI3YTMzMWJhIiwidCI6ImM2M2Q3YTg0LWZiY2QtNGI0NC1hOTZmLWNkNjM4ZDg4YzE1MSJ9",
    metrics: ["P&L", "Balance Sheet", "Profitability"],
    gradient: ["#34D399", "#0F766E"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Projects                                                                   */
/* -------------------------------------------------------------------------- */

export type Project = {
  id: string;
  title: string;
  /** Editable category label */
  category: string;
  description: string;
  stack: string[];
  /** Gradient stops used for the generated preview artwork */
  gradient: [string, string];
  /** Editable — set a real URL when a live demo exists. */
  liveUrl: string | null;
  /** Key into the dashboards array for the matching live Power BI report. */
  dashboardId: string | null;
  /** Key insight chips shown on the card. */
  insights: string[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    id: "payment-analysis",
    title: "Payment Dashboard",
    category: "Payment",
    description:
      "Interactive payment analysis covering the mix of online, cheque and cash collections, amount trends over month, and the top branches and companies by value. Fiscal year, quarter, month, branch, payment type, product and executive slicers let stakeholders drill into any slice of collections.",
    stack: ["Power BI", "DAX", "Power Query", "SQL Server"],
    gradient: ["#22D3EE", "#1D4ED8"],
    liveUrl: null,
    dashboardId: "payment-analysis",
    insights: ["Payment Mix", "Amount Over Month", "Top Branches", "Executive View"],
    featured: true,
  },
  {
    id: "manufacturing-efficiency",
    title: "Manufacturing Dashboard",
    category: "Manufacturing",
    description:
      "Manufacturing efficiency reporting across overview, quality, machine utilization and detail pages. Tracks total production, defect percentage, downtime and average efficiency rate, with production over time, machine and product-type breakdowns and shift-wise output for Morning, Afternoon and Night shifts.",
    stack: ["Power BI", "DAX", "Power Query", "SQL Server"],
    gradient: ["#8B5CF6", "#4C1D95"],
    liveUrl: null,
    dashboardId: "manufacturing-efficiency",
    insights: ["Production Output", "Defect & Downtime", "Machine Utilization", "Shift Analysis"],
    featured: true,
  },
  {
    id: "sales-performance",
    title: "Sales Dashboard",
    category: "Sales",
    description:
      "Sales reporting built around dedicated revenue, product, return and customer analysis pages. Surfaces revenue performance, product-level contribution, return behaviour and customer value so commercial decisions rest on a single consistent model.",
    stack: ["Power BI", "DAX", "Power Query", "SQL Server"],
    gradient: ["#F59E0B", "#B45309"],
    liveUrl: null,
    dashboardId: "sales-performance",
    insights: ["Revenue Analysis", "Product Analysis", "Return Analysis", "Customer Analysis"],
    featured: true,
  },
  {
    id: "finance-performance",
    title: "Finance Dashboard",
    category: "Finance",
    description:
      "Finance reporting with an overview, income statement and balance sheet. Revenue, COGS, gross profit and net profit are benchmarked against last year, alongside operating and net profit over time, assets and liabilities, and general and administrative expense analysis by entity, period and financial year.",
    stack: ["Power BI", "DAX", "SQL Server", "SAP Business One"],
    gradient: ["#34D399", "#0F766E"],
    liveUrl: null,
    dashboardId: "finance-performance",
    insights: ["P&L", "Balance Sheet", "Profit vs Benchmark", "Assets & Liabilities"],
    featured: true,
  },
];

/* -------------------------------------------------------------------------- */
/*  Services                                                                   */
/* -------------------------------------------------------------------------- */

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
  accent: string;
  /** Bullet points under each service. */
  features: string[];
};

export const services: Service[] = [
  {
    id: "powerbi-dashboard",
    title: "Power BI Dashboard Development",
    description:
      "Interactive, stakeholder-ready dashboards designed around the decisions your team actually makes.",
    icon: "dashboard",
    accent: "#F2C811",
    features: ["KPI-driven layouts", "Drill-through & slicers", "Executive-ready visuals"],
  },
  {
    id: "data-modelling",
    title: "Data Modelling & DAX",
    description:
      "Clean semantic models with purposeful measures, so every number on screen is traceable and consistent.",
    icon: "model",
    accent: "#8B5CF6",
    features: ["Star-schema modelling", "Reusable DAX measures", "Documented metric definitions"],
  },
  {
    id: "sql-development",
    title: "SQL Server Development",
    description:
      "Relational layers, views and stored procedures built to feed reporting with trustworthy, reconciled data.",
    icon: "database",
    accent: "#CC2927",
    features: ["Views, CTEs & stored procedures", "Joins and subqueries", "Reconciliation logic"],
  },
  {
    id: "power-query",
    title: "Data Preparation & Power Query",
    description:
      "Repeatable Power Query transformations that shape raw sources into reporting-ready tables.",
    icon: "powerquery",
    accent: "#3A6FE0",
    features: ["Source consolidation", "Column & type cleaning", "Refresh-safe pipelines"],
  },
  {
    id: "fabric-service",
    title: "Microsoft Fabric & Power BI Service",
    description:
      "Workspace, gateway and deployment setup so reports reach the right people securely and reliably.",
    icon: "fabric",
    accent: "#A78BFA",
    features: ["Workspace & dataset setup", "On-premises gateway", "Scheduled refresh & monitoring"],
  },
  {
    id: "security",
    title: "Row-Level Security",
    description:
      "Role-based access rules so every user sees exactly the data their role permits — and nothing more.",
    icon: "security",
    accent: "#34D399",
    features: ["Role design & testing", "Dynamic RLS with DAX", "Safe report sharing"],
  },
  {
    id: "performance",
    title: "Performance Optimization",
    description:
      "Model slimming, DAX tuning and query optimisation that keep heavy reports fast for every user.",
    icon: "gauge",
    accent: "#F59E0B",
    features: ["DAX performance tuning", "Model size reduction", "Slow-report diagnosis"],
  },
  {
    id: "reporting",
    title: "Automated Reporting",
    description:
      "Scheduled, refresh-driven reporting that replaces manual recurring spreadsheets and email packs.",
    icon: "refresh",
    accent: "#22D3EE",
    features: ["Refresh scheduling", "Gateway connectivity", "Distribution workflows"],
  },
  {
    id: "ad-hoc",
    title: "Ad-hoc Analysis & Excel",
    description:
      "Fast, precise answers for one-off questions — pivot summaries, validation sheets and quick prototypes.",
    icon: "table",
    accent: "#38BDF8",
    features: ["Pivot & summary reporting", "Ad-hoc SQL analysis", "Validation workings"],
  },
  {
    id: "maintenance",
    title: "Report Maintenance & Support",
    description:
      "Ongoing upkeep of live reports: refresh health, breaking changes, new requirements and user support.",
    icon: "workflow",
    accent: "#F472B6",
    features: ["Refresh troubleshooting", "Incremental enhancements", "Stakeholder support"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Certifications                                                             */
/* -------------------------------------------------------------------------- */

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  /** Short focus line shown under the title. */
  focus: string;
  /** Editable — add a credential URL when available. */
  url: string | null;
  accent: string;
};

export const certifications: Certification[] = [
  {
    id: "powerbi-sql",
    title: "Data Analysis with Power BI & SQL",
    issuer: "Codebasics",
    focus: "End-to-end analysis: SQL extraction, data modelling and interactive dashboard development in Power BI.",
    url: null,
    accent: "#F2C811",
  },
  {
    id: "ml",
    title: "Master Machine Learning for Data Science & AI",
    issuer: "Codebasics",
    focus: "Machine learning foundations for data science and applied AI problem solving.",
    url: null,
    accent: "#8B5CF6",
  },
];

/* -------------------------------------------------------------------------- */
/*  Education                                                                  */
/* -------------------------------------------------------------------------- */

export type EducationItem = {
  id: string;
  degree: string;
  field: string;
  institution: string;
  /** Editable — leave blank where the year is not confirmed. */
  year: string;
  score: string;
};

export const education: EducationItem[] = [
  {
    id: "btech",
    degree: "Bachelor of Technology (B.Tech)",
    field: "",
    institution: "Veer Bahadur Singh Purvanchal University (VBSPU)",
    year: "2020",
    score: "72%",
  },
  {
    id: "intermediate",
    degree: "Intermediate (Class 12)",
    field: "",
    institution: "Nehru Balodyan Inter College",
    year: "",
    score: "81%",
  },
  {
    id: "highschool",
    degree: "High School (Class 10)",
    field: "",
    institution: "Nehru Balodyan Inter College",
    year: "",
    score: "80%",
  },
];

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                 */
/* -------------------------------------------------------------------------- */

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "dashboards", label: "Dashboards" },
  { id: "services", label: "Services" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const stats = [
  { value: 4, suffix: "+", label: "Years of Experience" },
  { value: 4, suffix: "", label: "Professional Projects" },
  { value: 2, suffix: "", label: "Certifications" },
  { value: 4, suffix: "", label: "Live Dashboards" },
];
