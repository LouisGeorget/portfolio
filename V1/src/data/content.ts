export type Locale = "en" | "fr";

export interface TrackEntry {
  id: string;
  category: "experience" | "education";
  period: string;
  organization: string;
  role: string;
  location: string;
  badge?: string;
  summary: string;
  details: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
  context: string;
}

export interface ProjectEntry {
  id: "dame" | "mini-aladdin" | "benford-detector";
  index: string;
  title: string;
  subtitle: string;
  domain: string;
  featured?: boolean;
  lead: string;
  overview: string;
  headlineMetrics: ProjectMetric[];
  architecture: {
    heading: string;
    body: string;
  }[];
  specifications: {
    key: string;
    value: string;
  }[];
  stack: string[];
  v11Note: string;
}

export interface CapabilityColumn {
  id: string;
  index: string;
  title: string;
  items: string[];
}

export interface LanguageEntry {
  language: string;
  proficiency: string;
  note?: string;
}

export interface PortfolioData {
  nav: {
    trackRecord: string;
    projects: string;
    capabilities: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    statementLead: string;
    statementEmphasis: string;
    bio: string;
    primaryCta: string;
    secondaryCta: string;
    summaryGrid: {
      label: string;
      value: string;
      detail: string;
    }[];
  };
  trackRecord: {
    index: string;
    title: string;
    subtitle: string;
    primaryEntries: TrackEntry[];
    archivedToggleOpen: string;
    archivedToggleClose: string;
    archivedNote: string;
    archivedEntries: TrackEntry[];
  };
  projects: {
    index: string;
    title: string;
    subtitle: string;
    openCaseStudy: string;
    drawerClose: string;
    drawerArchitecture: string;
    drawerSpecs: string;
    drawerStack: string;
    drawerInquiry: string;
    items: ProjectEntry[];
  };
  capabilities: {
    index: string;
    title: string;
    subtitle: string;
    columns: CapabilityColumn[];
    languagesLabel: string;
    languages: LanguageEntry[];
  };
  contact: {
    index: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    phoneLabel: string;
    linkedinLabel: string;
    cvLabel: string;
    cvStatus: string;
    cvNote: string;
    copyLabel: string;
    copiedLabel: string;
  };
  footer: {
    copyright: string;
    location: string;
  };
}

export const CONTACT = {
  email: "louisgeorget@icloud.com",
  phone: "+33 7 62 67 24 61",
  phoneHref: "tel:+33762672461",
  linkedinUrl: "https://www.linkedin.com/in/louis-georget-8304b2329",
  linkedinDisplay: "linkedin.com/in/louis-georget-8304b2329",
};

export const CONTENT: Record<Locale, PortfolioData> = {
  en: {
    nav: {
      trackRecord: "Track Record",
      projects: "Projects",
      capabilities: "Capabilities",
      contact: "Contact",
    },
    hero: {
      eyebrow: "PARIS · MASTER 1 CCA APPRENTICE · NATIXIS CIB",
      name: "Louis Georget",
      statementLead: "Financial Data Scientist & AI Builder",
      statementEmphasis: "— Master’s apprentice using AI and data to automate financial processes.",
      bio: "Master 1 CCA work-study student at EDC Paris and Financial Data Scientist & AI Builder at Natixis CIB (2026–2028). Grounded in scientific preparatory training (PCSI) and top-of-class corporate finance (ENGDE), I leverage AI tools and Python to build financial automation solutions, analyze workflows, and develop quantitative projects.",
      primaryCta: "Inspect Selected Work",
      secondaryCta: "Contact & Credentials",
      summaryGrid: [
        {
          label: "Current Position",
          value: "Natixis CIB",
          detail: "Apprenticeship · Financial Data Scientist & AI Builder (2026–2028)",
        },
        {
          label: "Graduate Track",
          value: "Master 1 CCA",
          detail: "EDC Paris Business School · Accounting, Control & Audit",
        },
        {
          label: "Flagship System",
          value: "-54.8% Drawdown",
          detail: "DAME Quant Engine vs. SPY over 21-year backtest",
        },
      ],
    },
    trackRecord: {
      index: "01",
      title: "Track Record",
      subtitle:
        "Current banking role, startup financial controlling, and graduate track. Expand below for full academic lineage.",
      primaryEntries: [
        {
          id: "natixis-cib",
          category: "experience",
          period: "Sept 2026 — Sept 2028",
          organization: "Natixis CIB",
          role: "Financial Data Scientist & AI Builder",
          location: "Paris",
          badge: "Apprenticeship",
          summary:
            "Designing bespoke AI automation tooling and analyzing operational workflows for Finance teams within Corporate & Investment Banking.",
          details: [
            "Architecting and deploying automated internal tools to streamline recurring Finance team operations.",
            "Conducting end-to-end process analysis across financial reporting and control workflows to surface automation leverage.",
          ],
        },
        {
          id: "edc-paris",
          category: "education",
          period: "2026 — 2028",
          organization: "EDC Paris Business School",
          role: "Master 1 — Accounting, Control & Audit (CCA)",
          location: "Paris",
          badge: "Work-Study",
          summary:
            "Graduate specialization in statutory audit, advanced corporate accounting, internal control frameworks, and financial governance.",
          details: [
            "Two-year work-study curriculum completed concurrently with Natixis CIB apprenticeship.",
          ],
        },
        {
          id: "tandem",
          category: "experience",
          period: "2024 — 2025",
          organization: "Tandem",
          role: "Junior Financial Controller",
          location: "Paris",
          badge: "Internship · Startup",
          summary:
            "Internship supporting multi-year financial projections and management control frameworks for fundraising and operational visibility.",
          details: [
            "Business Plan & Financial Modeling: constructed multi-year P&L, cash flow forecasts, and scenario models for fundraising and growth strategy.",
            "Management Control: designed recurring management dashboards, KPI frameworks, and periodic financial reporting.",
          ],
        },
      ],
      archivedToggleOpen: "Full academic background",
      archivedToggleClose: "Collapse academic background",
      archivedNote: "ENGDE Top of Class · PCSI · PASS · Baccalauréat",
      archivedEntries: [
        {
          id: "engde",
          category: "education",
          period: "2024 — 2026",
          organization: "ENGDE Paris",
          role: "Bachelor in Audit, Finance & Consulting",
          location: "Paris",
          badge: "Top of Class",
          summary:
            "Graduated first in class across statutory audit, corporate taxation, financial mathematics, treasury management, and financial statement forecasting.",
          details: [
            "Core coursework: Management Accounting, Statutory Audit, Financial Statement Analysis & Forecasting, Corporate Law, Treasury Management, Financial Mathematics.",
          ],
        },
        {
          id: "pcsi",
          category: "education",
          period: "2023 — 2024",
          organization: "Lycée Pierre d’Ailly",
          role: "Scientific Preparatory Class (PCSI)",
          location: "Compiègne",
          summary:
            "Intensive mathematics, physics, and computer science curriculum (49h/week) building analytical rigor and algorithmic discipline.",
          details: [],
        },
        {
          id: "pass",
          category: "education",
          period: "2022 — 2023",
          organization: "UPJV — Université de Picardie Jules Verne",
          role: "PASS — First Year of Medical Studies",
          location: "Amiens",
          summary:
            "Highly selective competitive year developing deep autonomy, structured methodology, and rapid assimilation under pressure.",
          details: [],
        },
        {
          id: "bac",
          category: "education",
          period: "2018 — 2022",
          organization: "Institut Saint Dominique",
          role: "French Baccalauréat — Mathematics & Physics-Chemistry",
          location: "Mortefontaine",
          badge: "With Honors",
          summary:
            "Quantitative high school track focused on pure mathematics and physical sciences.",
          details: [],
        },
      ],
    },
    projects: {
      index: "02",
      title: "Selected Engineering & Research",
      subtitle:
        "Three self-built financial systems spanning autonomous quantitative execution, macro data lakes, and forensic audit analytics.",
      openCaseStudy: "Read Case Study",
      drawerClose: "Close",
      drawerArchitecture: "System Architecture & Engineering",
      drawerSpecs: "Quantitative Specifications",
      drawerStack: "Technology & Standards",
      drawerInquiry: "Request Architecture Brief",
      items: [
        {
          id: "dame",
          index: "01",
          title: "DAME — Quantitative Execution Engine & Autonomous Terminal",
          subtitle: "Event-Driven Trading Infrastructure · Prop-Firm Risk Engine · macOS Native App",
          domain: "Quantitative Trading & Systems Engineering",
          featured: true,
          lead: "Originally architected as a zero-lookahead event-driven futures engine (CME MES/MNQ) for prop-firm compliance, evolved into an autonomous US sector ETF momentum & macro-regime allocation platform running live paper execution via Alpaca with a dedicated native macOS terminal.",
          overview:
            "Built around a single strict engineering principle: one identical event-driven core powers both historical simulation and live order execution. Only the market data feed and broker adapter switch between research and production — eliminating backtest-to-live structural drift. Across 21 years of realistic unlevered out-of-sample simulation (2005–2026, 5,511 daily bars, 5 bps/side transaction costs), DAME slashes maximum drawdown by more than half compared to SPY Buy & Hold while maintaining disciplined positive compounding.",
          headlineMetrics: [
            {
              label: "Max Drawdown (21Y)",
              value: "-24.95%",
              context: "vs. -55.19% SPY Buy & Hold (-54.8% risk reduction)",
            },
            {
              label: "Unlevered CAGR",
              value: "+8.37%",
              context: "Net of 5 bps/side costs · 1.0x leverage · 0.61 Sharpe",
            },
            {
              label: "Paper Account NAV",
              value: "$104,705.49",
              context: "+4.71% net return on $100,000 Alpaca Paper capital",
            },
            {
              label: "Test Coverage",
              value: "254 Tests",
              context: "Unit, broker gateway, sentinel & Chrome UI — 0 failures",
            },
          ],
          architecture: [
            {
              heading: "Dual-Asset Momentum & Macro-Regime Allocation",
              body: "Ranks 9 major US Sector SPDR ETFs (XLE, XLV, XLK, XLI, XLY, XLP, XLU, XLF, XLB) on relative momentum at 21:45 CET pre-close, allocating to the top two leaders with zero unnecessary turnover when leaders persist. Under bearish macro regimes (SPY < SMA200), rotates defensively into SHY / Cash.",
            },
            {
              heading: "Two-Layer Sentinel & Prop-Firm Risk Compliance",
              body: "Enforces a dynamic 10% trailing stop tracked against persistent high-watermarks plus a systemic intraday crash circuit breaker (-5.0% SPY). Includes full prop-firm compliance modules (EOD/intraday trailing drawdown, consistency governor, news blackout calendar, walk-forward validation, and trade-level Monte Carlo stress tests).",
            },
            {
              heading: "Production Backend, Daemon & Native Desktop Terminal",
              body: "FastAPI REST backend wrapping a singleton AlpacaGateway with market-aware TTL caching and local JSON failover snapshots that absorb daily broker maintenance windows seamlessly. Supervised by a native macOS LaunchAgent daemon with smart catch-up after wake/reboot, paired with a Cocoa/WebKit desktop terminal (DAME Terminal.app) featuring visibility-aware polling that cuts API load by over 80%.",
            },
          ],
          specifications: [
            { key: "Backtest Horizon", value: "2005 — 2026 (5,511 daily bars)" },
            { key: "Execution Realism", value: "Zero lookahead · 1.0x leverage · 5 bps/side" },
            { key: "Benchmark Comparison", value: "DAME -24.95% MaxDD vs. SPY -55.19% MaxDD" },
            { key: "Live Paper Broker", value: "Alpaca Markets API ($104,705.49 NAV)" },
            { key: "Automation Runtime", value: "FastAPI + macOS LaunchAgent (Smart Catch-Up)" },
            { key: "Verification Suite", value: "254 Pytest & Chrome UI assertions (100% pass)" },
          ],
          stack: [
            "Python",
            "FastAPI",
            "Alpaca API",
            "Tradovate Client",
            "Parquet",
            "Pytest",
            "macOS LaunchAgent",
            "WebKit / Cocoa",
          ],
          v11Note:
            "Interactive 21-year equity & drawdown curve module scheduled for V1.1.",
        },
        {
          id: "mini-aladdin",
          index: "02",
          title: "Mini-ALADDIN",
          subtitle: "Global Macro Data Lake & Ledoit-Wolf Portfolio Optimization",
          domain: "Asset Allocation & Macro Data Engineering",
          lead: "A modular quantitative research framework combining a cross-asset Global Macro Data Lake synchronized with Federal Reserve (FRED) indicators and Ledoit-Wolf covariance shrinkage for stabilized portfolio construction.",
          overview:
            "Inspired by institutional risk and allocation platforms, Mini-ALADDIN unifies multi-asset market data ingestion with macroeconomic time-series engineering. A dedicated DataLakeAgent extracts global benchmarks alongside US yield-curve, inflation, and unemployment series from FRED, aligns frequencies into a clean Parquet store, and feeds a Ledoit-Wolf regularized optimizer to curb estimation noise in correlation matrices.",
          headlineMetrics: [
            {
              label: "Asset Coverage",
              value: "Multi-Asset",
              context: "Equities, ETFs, FX, Gold, Oil, VIX, US 10Y & BTC",
            },
            {
              label: "Macro Integration",
              value: "FRED Sync",
              context: "T10Y2Y yield curve, UNRATE & CPIAUCSL resampled daily",
            },
            {
              label: "Covariance Model",
              value: "Ledoit-Wolf",
              context: "Shrinkage regularization for out-of-sample weight stability",
            },
          ],
          architecture: [
            {
              heading: "Cross-Asset & Federal Reserve Data Lake",
              body: "Ingests historical price series across 8 macro benchmarks (S&P 500, NASDAQ, EUR/USD, Gold, Crude Oil, VIX, US 10Y Treasury Yield, Bitcoin) plus curated equity/ETF baskets, synchronized via daily forward-fill with St. Louis Fed macroeconomic series.",
            },
            {
              heading: "Shrinkage-Regularized Portfolio Construction",
              body: "Applies Ledoit-Wolf covariance shrinkage to mitigate sample covariance instability, generating correlation diagnostics and risk-adjusted allocation weights alongside automated synthetic market reporting.",
            },
          ],
          specifications: [
            { key: "Storage Layer", value: "Columnar Parquet Data Lake" },
            { key: "Market Sources", value: "Yahoo Finance + Federal Reserve FRED" },
            { key: "Macro Factors", value: "T10Y2Y · UNRATE · CPIAUCSL" },
            { key: "Optimization Method", value: "Ledoit-Wolf Covariance Shrinkage" },
          ],
          stack: [
            "Python",
            "Pandas",
            "NumPy",
            "Ledoit-Wolf",
            "FRED API",
            "Parquet",
          ],
          v11Note:
            "Interactive correlation heatmap & efficient frontier module scheduled for V1.1.",
        },
        {
          id: "benford-detector",
          index: "03",
          title: "Benford Detector",
          subtitle: "Forensic Financial Statement Audit Pipeline",
          domain: "Statutory Audit & Forensic Data Analytics",
          lead: "Automated Python forensic accounting pipeline extracting multi-year Income Statement, Balance Sheet, and Cash Flow figures from a single ticker to benchmark leading-digit distributions against Benford’s Law.",
          overview:
            "Designed directly around statutory audit and anomaly-screening use cases, Benford Detector automates the collection and cleansing of corporate financial statements across custom multi-year windows. It extracts leading significant digits across every reported accounting line item and evaluates empirical frequencies against Benford’s theoretical logarithmic law — surfacing statistical deviations for targeted audit review.",
          headlineMetrics: [
            {
              label: "Workflow Input",
              value: "1 Ticker",
              context: "Automated multi-year P&L, Balance Sheet & Cash Flow ingestion",
            },
            {
              label: "Statistical Law",
              value: "log10(1 + 1/d)",
              context: "First-digit conformity testing across digits 1 through 9",
            },
            {
              label: "Audit Output",
              value: "Interactive",
              context: "Plotly & Matplotlib conformity charts highlighting anomalies",
            },
          ],
          architecture: [
            {
              heading: "Automated Statement Extraction & Cleansing",
              body: "Queries multi-period annual and TTM financial statements via yahooquery for any listed equity ticker, sanitizing null fields, non-numeric entries, and scale variations across Income Statement, Balance Sheet, and Cash Flow tables.",
            },
            {
              heading: "Leading-Digit Conformity Diagnostics",
              body: "Computes empirical digit frequencies across all reported monetary lines and overlays them against Benford’s theoretical distribution (30.1% for digit 1 down to 4.6% for digit 9) to flag irregular reporting distributions.",
            },
          ],
          specifications: [
            { key: "Financial Scope", value: "Income Statement · Balance Sheet · Cash Flow" },
            { key: "Input Parameters", value: "Equity Ticker + Custom Year Range" },
            { key: "Analytical Basis", value: "Benford’s First-Digit Logarithmic Law" },
            { key: "Visualization Layer", value: "Plotly Interactive + Matplotlib Reports" },
          ],
          stack: [
            "Python",
            "yahooquery",
            "Pandas",
            "NumPy",
            "Plotly",
            "Matplotlib",
          ],
          v11Note:
            "Interactive ticker Benford conformity visualizer scheduled for V1.1.",
        },
      ],
    },
    capabilities: {
      index: "03",
      title: "Capabilities",
      subtitle:
        "Institutional finance foundations paired with quantitative modeling, BI, and production Python engineering.",
      columns: [
        {
          id: "market-quant",
          index: "I",
          title: "Market & Quantitative Finance",
          items: [
            "Derivatives & Risk Management (John C. Hull)",
            "Portfolio Optimization & Shrinkage (Ledoit-Wolf)",
            "Systematic & Algorithmic Trading Architecture",
            "Financial Mathematics & Time-Series Analysis",
            "Backtesting, Walk-Forward & Monte Carlo Stress",
          ],
        },
        {
          id: "audit-corp",
          index: "II",
          title: "Audit, Control & Corporate Finance",
          items: [
            "Statutory Audit & Internal Control Frameworks",
            "Financial Modeling & Multi-Year Business Plans",
            "Management Control & Executive KPI Design",
            "Financial Statement Analysis & Forecasting",
            "Corporate Taxation, Law & Treasury Management",
          ],
        },
        {
          id: "data-ai",
          index: "III",
          title: "Data, Automation & AI Tools",
          items: [
            "Python (Pandas, NumPy, FastAPI, Pytest)",
            "AI-Assisted Development & Process Automation",
            "Event-Driven Workflows & REST Integrations",
            "VBA Financial Macros & Automated Reporting",
            "COBOL · LaTeX · TypeScript · Parquet",
          ],
        },
        {
          id: "platforms",
          index: "IV",
          title: "Institutional Platforms",
          items: [
            "Bloomberg Terminal",
            "Power BI (Executive Dashboards & Data Models)",
            "Advanced Excel & Financial Modeling",
            "Process Analysis & Operational Mapping",
            "Git · Automated Testing & CI Discipline",
          ],
        },
      ],
      languagesLabel: "Languages",
      languages: [
        { language: "French", proficiency: "Native" },
        { language: "English", proficiency: "C1 — Fluent", note: "Internship in England" },
        { language: "Spanish", proficiency: "B1 — Intermediate" },
        { language: "German", proficiency: "A1 — Foundations" },
      ],
    },
    contact: {
      index: "04",
      title: "Contact",
      subtitle:
        "Direct channels for professional inquiries across banking, quantitative finance, and engineering.",
      emailLabel: "Email",
      phoneLabel: "Telephone",
      linkedinLabel: "LinkedIn",
      cvLabel: "Curriculum Vitae",
      cvStatus: "Under revision",
      cvNote:
        "Updated PDF integrating Natixis CIB & Master 1 CCA will be published shortly.",
      copyLabel: "Copy",
      copiedLabel: "Copied",
    },
    footer: {
      copyright: "2026 Louis Georget",
      location: "Paris, France",
    },
  },
  fr: {
    nav: {
      trackRecord: "Parcours",
      projects: "Projets",
      capabilities: "Socle",
      contact: "Contact",
    },
    hero: {
      eyebrow: "PARIS · ÉTUDIANT EN ALTERNANCE MASTER 1 CCA · NATIXIS CIB",
      name: "Louis Georget",
      statementLead: "Financial Data Scientist & AI Builder",
      statementEmphasis: "— alternant en finance utilisant l’IA et la data pour automatiser les processus.",
      bio: "Étudiant en alternance en Master 1 CCA à l’EDC Paris et Financial Data Scientist & AI Builder chez Natixis CIB (2026–2028). Issu d’une classe préparatoire scientifique (PCSI) et diplômé Major de promotion à l’ENGDE, j’utilise l’IA et Python pour développer des outils d’automatisation, analyser les processus métiers et mener des projets quantitatifs.",
      primaryCta: "Explorer les Projets",
      secondaryCta: "Contact & Coordonnées",
      summaryGrid: [
        {
          label: "Poste Actuel",
          value: "Natixis CIB",
          detail: "Alternance · Financial Data Scientist & AI Builder (2026–2028)",
        },
        {
          label: "Formation Master",
          value: "Master 1 CCA",
          detail: "EDC Paris Business School · Comptabilité, Contrôle, Audit",
        },
        {
          label: "Système Phare",
          value: "-54,8% Drawdown",
          detail: "Moteur quantitatif DAME vs SPY sur backtest 21 ans",
        },
      ],
    },
    trackRecord: {
      index: "01",
      title: "Parcours",
      subtitle:
        "Alternance actuelle en BFI, contrôle de gestion en startup et cursus Master. Dépliez ci-dessous pour le parcours académique complet.",
      primaryEntries: [
        {
          id: "natixis-cib",
          category: "experience",
          period: "Sept 2026 — Sept 2028",
          organization: "Natixis CIB",
          role: "Financial Data Scientist & AI Builder",
          location: "Paris",
          badge: "Alternance",
          summary:
            "Conception d’outils d’automatisation IA sur mesure et analyse des processus métiers pour les équipes Finance en Banque de Financement et d’Investissement.",
          details: [
            "Développement et déploiement d’outils internes visant à automatiser les tâches récurrentes des équipes Finance.",
            "Analyse approfondie des processus financiers pour identifier les gains d’efficacité et les leviers d’automatisation.",
          ],
        },
        {
          id: "edc-paris",
          category: "education",
          period: "2026 — 2028",
          organization: "EDC Paris Business School",
          role: "Master 1 — Comptabilité, Contrôle, Audit (CCA)",
          location: "Paris",
          badge: "Alternance",
          summary:
            "Spécialisation en audit légal, comptabilité approfondie, contrôle interne et gouvernance financière.",
          details: [
            "Cursus en alternance sur deux ans mené en parallèle de mon poste chez Natixis CIB.",
          ],
        },
        {
          id: "tandem",
          category: "experience",
          period: "2024 — 2025",
          organization: "Tandem",
          role: "Contrôleur de Gestion Junior",
          location: "Paris",
          badge: "Stage · Startup",
          summary:
            "Stage dédié à la construction de projections financières pluriannuelles et de dispositifs de contrôle de gestion en soutien de la croissance.",
          details: [
            "Business Plan & Modélisation Financière : élaboration de prévisions pluriannuelles et d’analyses de scénarios pour appuyer la levée de fonds.",
            "Contrôle de Gestion : conception de tableaux de bord, cadres de KPI et reporting financier périodique.",
          ],
        },
      ],
      archivedToggleOpen: "Parcours académique complet",
      archivedToggleClose: "Réduire le parcours académique",
      archivedNote: "ENGDE Major de promotion · PCSI · PASS · Baccalauréat",
      archivedEntries: [
        {
          id: "engde",
          category: "education",
          period: "2024 — 2026",
          organization: "ENGDE Paris",
          role: "Bachelor Audit, Finance & Conseil",
          location: "Paris",
          badge: "Major de promotion",
          summary:
            "Diplômé premier de promotion : audit légal, fiscalité, mathématiques financières, gestion de trésorerie et analyse des états de synthèse.",
          details: [
            "Enseignements clés : Comptabilité de gestion, Audit financier, Analyse et prévisions financières, Droit des sociétés, Trésorerie, Mathématiques financières.",
          ],
        },
        {
          id: "pcsi",
          category: "education",
          period: "2023 — 2024",
          organization: "Lycée Pierre d’Ailly",
          role: "Classe Préparatoire Scientifique (PCSI)",
          location: "Compiègne",
          summary:
            "Formation intensive en mathématiques, physique et informatique (49h/semaine) forgeant rigueur analytique et discipline algorithmique.",
          details: [],
        },
        {
          id: "pass",
          category: "education",
          period: "2022 — 2023",
          organization: "UPJV — Université de Picardie Jules Verne",
          role: "PASS — Première année de médecine",
          location: "Amiens",
          summary:
            "Année sélective développant autonomie, organisation rigoureuse et capacité d’assimilation rapide.",
          details: [],
        },
        {
          id: "bac",
          category: "education",
          period: "2018 — 2022",
          organization: "Institut Saint Dominique",
          role: "Baccalauréat Général — Mathématiques & Physique-Chimie",
          location: "Mortefontaine",
          badge: "Mention Assez Bien",
          summary:
            "Socle quantitatif centré sur les mathématiques et les sciences physiques.",
          details: [],
        },
      ],
    },
    projects: {
      index: "02",
      title: "Ingénierie & Recherche",
      subtitle:
        "Trois systèmes financiers conçus de bout en bout : exécution quantitative autonome, data lake macro-financier et audit forensique.",
      openCaseStudy: "Lire l’étude de cas",
      drawerClose: "Fermer",
      drawerArchitecture: "Architecture & Ingénierie",
      drawerSpecs: "Spécifications Quantitatives",
      drawerStack: "Technologies & Standards",
      drawerInquiry: "Demander une note d’architecture",
      items: [
        {
          id: "dame",
          index: "01",
          title: "DAME — Moteur d’Exécution Quantitative & Terminal Autonome",
          subtitle: "Infrastructure Event-Driven · Risk Engine Prop-Firm · App Native macOS",
          domain: "Trading Quantitatif & Ingénierie Systèmes",
          featured: true,
          lead: "Initialement conçu comme un moteur event-driven zéro-lookahead sur futures CME (MES/MNQ) pour la conformité prop-firm, évolué en plateforme autonome de momentum sectoriel US et d’allocation par régime macro opérant sur Alpaca Paper avec terminal desktop natif macOS.",
          overview:
            "Construit autour d’un principe d’ingénierie strict : un unique cœur event-driven pilote à l’identique le backtest historique et l’exécution en direct. Seuls le flux de données et l’adaptateur courtier changent — supprimant toute dérive structurelle entre recherche et production. Sur 21 ans de backtest réaliste sans levier (2005–2026, 5 511 barres journalières, frais de 5 bps/côté), DAME réduit le drawdown maximal de plus de moitié par rapport au SPY Buy & Hold.",
          headlineMetrics: [
            {
              label: "Drawdown Max (21 ans)",
              value: "-24,95%",
              context: "vs -55,19% SPY Buy & Hold (-54,8% de risque en moins)",
            },
            {
              label: "CAGR Sans Levier",
              value: "+8,37%",
              context: "Net de frais (5 bps/côté) · Levier 1,0x · Sharpe 0,61",
            },
            {
              label: "NAV Compte Paper",
              value: "$104,705.49",
              context: "+4,71% de gain net sur capital initial de $100,000",
            },
            {
              label: "Validation Qualité",
              value: "254 Tests",
              context: "Unitaires, passerelle, sentinelle & UI Chrome — 0 échec",
            },
          ],
          architecture: [
            {
              heading: "Momentum Sectoriel Dual-Asset & Filtre Macro",
              body: "Classe 9 ETF sectoriels majeurs US (XLE, XLV, XLK, XLI, XLY, XLP, XLU, XLF, XLB) par momentum relatif à 21h45 CET avant clôture, avec rotation nulle lorsque les leaders restent inchangés. En régime macro baissier (SPY < SMA200), bascule défensivement vers SHY / Cash.",
            },
            {
              heading: "Sentinelle Double Couche & Gouvernance Prop-Firm",
              body: "Applique un stop suiveur dynamique à 10 % sous le plus haut persisté ainsi qu’un coupe-circuit de krach systémique (-5,0 % intraday sur SPY). Intègre également les règles complètes de conformité prop-firm (trailing drawdown EOD/intraday, règle de régularité, blackout macro, walk-forward et Monte Carlo).",
            },
            {
              heading: "Backend Production, Daemon & Terminal Natif macOS",
              body: "Serveur FastAPI encapsulant un singleton AlpacaGateway avec cache TTL adaptatif et snapshots JSON locaux absorbant sans erreur les maintenances courtier quotidiennes. Supervisé par un LaunchAgent macOS avec rattrapage intelligent au réveil et une application native Cocoa/WebKit (DAME Terminal.app) réduisant la charge API de plus de 80 %.",
            },
          ],
          specifications: [
            { key: "Horizon Backtest", value: "2005 — 2026 (5 511 barres journalières)" },
            { key: "Hypothèses d’Exécution", value: "Zéro lookahead · Levier 1,0x · 5 bps/côté" },
            { key: "Comparaison Indice", value: "DAME -24,95% MaxDD vs SPY -55,19% MaxDD" },
            { key: "Exécution Paper", value: "Alpaca Markets API ($104,705.49 NAV)" },
            { key: "Automatisation", value: "FastAPI + macOS LaunchAgent (Smart Catch-Up)" },
            { key: "Suite de Tests", value: "254 tests Pytest & Chrome UI (100 % validés)" },
          ],
          stack: [
            "Python",
            "FastAPI",
            "Alpaca API",
            "Tradovate Client",
            "Parquet",
            "Pytest",
            "macOS LaunchAgent",
            "WebKit / Cocoa",
          ],
          v11Note:
            "Module interactif de courbe d’équité et de drawdown sur 21 ans prévu en V1.1.",
        },
        {
          id: "mini-aladdin",
          index: "02",
          title: "Mini-ALADDIN",
          subtitle: "Data Lake Global Macro & Optimisation Ledoit-Wolf",
          domain: "Allocation d’Actifs & Ingénierie Macro-Données",
          lead: "Architecture modulaire de recherche quantitative unifiant un Data Lake multi-actifs synchronisé avec les indicateurs de la Réserve Fédérale (FRED) et une optimisation de portefeuille par régularisation de Ledoit-Wolf.",
          overview:
            "Inspiré des plateformes institutionnelles de gestion des risques, Mini-ALADDIN combine collecte de données de marché multi-classes d’actifs et intégration macroéconomique. Un agent dédié (DataLakeAgent) agrège indices, devises, matières premières et taux avec les séries macro de la FED de Saint-Louis au format Parquet, puis alimente un optimiseur de covariance régularisé par Ledoit-Wolf pour stabiliser les pondérations.",
          headlineMetrics: [
            {
              label: "Couverture Actifs",
              value: "Multi-Actifs",
              context: "Actions, ETF, FX, Or, Pétrole, VIX, Taux US 10A & BTC",
            },
            {
              label: "Synchronisation Macro",
              value: "Base FRED",
              context: "Courbe T10Y2Y, chômage UNRATE & inflation CPIAUCSL",
            },
            {
              label: "Estimateur Risque",
              value: "Ledoit-Wolf",
              context: "Régularisation de covariance pour allocations robustes",
            },
          ],
          architecture: [
            {
              heading: "Data Lake Cross-Asset & Réserve Fédérale",
              body: "Télécharge et nettoie les séries historiques sur 8 marqueurs globaux (S&P 500, NASDAQ, EUR/USD, Or, Pétrole, VIX, Taux 10 ans US, Bitcoin) et paniers actions/ETF, réalignés quotidiennement avec les indicateurs macroéconomiques FRED.",
            },
            {
              heading: "Allocation Optimisée par Régularisation",
              body: "Applique l’estimateur de Ledoit-Wolf pour corriger le bruit d’échantillonnage des matrices de covariance, générant diagnostics de corrélation, allocations optimales et rapports synthétiques.",
            },
          ],
          specifications: [
            { key: "Stockage", value: "Data Lake colonnaire Parquet" },
            { key: "Sources de Données", value: "Yahoo Finance + Federal Reserve FRED" },
            { key: "Facteurs Macro", value: "T10Y2Y · UNRATE · CPIAUCSL" },
            { key: "Méthode Quantitative", value: "Shrinkage de Covariance Ledoit-Wolf" },
          ],
          stack: [
            "Python",
            "Pandas",
            "NumPy",
            "Ledoit-Wolf",
            "FRED API",
            "Parquet",
          ],
          v11Note:
            "Matrice de corrélation et frontière efficiente interactives prévues en V1.1.",
        },
        {
          id: "benford-detector",
          index: "03",
          title: "Benford Detector",
          subtitle: "Pipeline d’Audit Forensique des États Financiers",
          domain: "Audit Légal & Data Analytics Forensique",
          lead: "Pipeline Python automatisé d’audit financier extrayant compte de résultat, bilan et flux de trésorerie à partir d’un unique ticker pour confronter la distribution des premiers chiffres à la loi de Benford.",
          overview:
            "Conçu pour répondre aux méthodes quantitatives d’audit légal et de détection d’anomalies, Benford Detector automatise l’extraction et l’assainissement des états financiers pluriannuels d’entreprises cotées. Il isole le premier chiffre significatif de chaque agrégat comptable et mesure l’écart statistique face à la loi logarithmique théorique de Benford afin d’orienter les diligences d’audit.",
          headlineMetrics: [
            {
              label: "Entrée Pipeline",
              value: "1 Ticker",
              context: "Extraction automatisée P&L, Bilan & Cash-Flow pluriannuels",
            },
            {
              label: "Loi Statistique",
              value: "log10(1 + 1/d)",
              context: "Test de conformité sur les chiffres significatifs 1 à 9",
            },
            {
              label: "Restitution Audit",
              value: "Interactive",
              context: "Graphiques Plotly & Matplotlib ciblant les écarts anormaux",
            },
          ],
          architecture: [
            {
              heading: "Extraction & Assainissement Multi-Périodes",
              body: "Interroge les états financiers annuels et TTM via yahooquery pour n’importe quel titre coté, normalise les champs manquants et consolide compte de résultat, bilan et cash-flow sur la fenêtre choisie.",
            },
            {
              heading: "Diagnostic de Conformité Benford",
              body: "Calcule les fréquences empiriques des premiers chiffres significatifs et les confronte à la courbe théorique de Benford (de 30,1 % pour le chiffre 1 à 4,6 % pour le 9) pour signaler toute déviation atypique.",
            },
          ],
          specifications: [
            { key: "Périmètre Comptable", value: "Compte de Résultat · Bilan · Cash-Flow" },
            { key: "Paramètres", value: "Ticker boursier + Plage d’années libre" },
            { key: "Modèle Statistique", value: "Loi Logarithmique de Benford (1er chiffre)" },
            { key: "Visualisation", value: "Graphiques interactifs Plotly & Matplotlib" },
          ],
          stack: [
            "Python",
            "yahooquery",
            "Pandas",
            "NumPy",
            "Plotly",
            "Matplotlib",
          ],
          v11Note:
            "Visualiseur interactif de conformité Benford par ticker prévu en V1.1.",
        },
      ],
    },
    capabilities: {
      index: "03",
      title: "Socle Financier & Technique",
      subtitle:
        "Fondamentaux de finance institutionnelle associés à la modélisation quantitative, la BI et l’ingénierie Python.",
      columns: [
        {
          id: "market-quant",
          index: "I",
          title: "Finance de Marché & Quantitative",
          items: [
            "Produits Dérivés & Gestion des Risques (John C. Hull)",
            "Optimisation de Portefeuille & Régularisation (Ledoit-Wolf)",
            "Architecture de Trading Systématique & Algorithmique",
            "Mathématiques Financières & Séries Temporelles",
            "Backtesting, Walk-Forward & Stress Tests Monte Carlo",
          ],
        },
        {
          id: "audit-corp",
          index: "II",
          title: "Audit, Contrôle & Finance d’Entreprise",
          items: [
            "Audit Légal & Dispositifs de Contrôle Interne",
            "Modélisation Financière & Business Plans Pluriannuels",
            "Contrôle de Gestion & Architecture de KPI",
            "Analyse des États Financiers & Prévisions",
            "Fiscalité, Droit des Sociétés & Gestion de Trésorerie",
          ],
        },
        {
          id: "data-ai",
          index: "III",
          title: "Data, Automatisation & Outils IA",
          items: [
            "Python (Pandas, NumPy, FastAPI, Pytest)",
            "Développement assisté par IA & Automatisation",
            "Workflows Event-Driven & Intégrations REST",
            "VBA & Macros de Reporting Financier",
            "COBOL · LaTeX · TypeScript · Parquet",
          ],
        },
        {
          id: "platforms",
          index: "IV",
          title: "Plateformes Institutionnelles",
          items: [
            "Bloomberg Terminal",
            "Power BI (Tableaux de bord & Modèles de Données)",
            "Excel Avancé & Modélisation Financière",
            "Cartographie & Analyse de Processus",
            "Git · Tests Automatisés & Rigueur Production",
          ],
        },
      ],
      languagesLabel: "Langues",
      languages: [
        { language: "Français", proficiency: "Langue maternelle" },
        { language: "Anglais", proficiency: "C1 — Courant", note: "Stage en Angleterre" },
        { language: "Espagnol", proficiency: "B1 — Intermédiaire" },
        { language: "Allemand", proficiency: "A1 — Notions" },
      ],
    },
    contact: {
      index: "04",
      title: "Contact",
      subtitle:
        "Canaux directs pour tout échange professionnel en banque, finance quantitative ou ingénierie.",
      emailLabel: "Email",
      phoneLabel: "Téléphone",
      linkedinLabel: "LinkedIn",
      cvLabel: "Curriculum Vitae",
      cvStatus: "En cours d’actualisation",
      cvNote:
        "Version mise à jour intégrant Natixis CIB et le Master 1 CCA disponible prochainement.",
      copyLabel: "Copier",
      copiedLabel: "Copié",
    },
    footer: {
      copyright: "2026 Louis Georget",
      location: "Paris, France",
    },
  },
};
