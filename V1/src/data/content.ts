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
      title: "Flagship Systems & Research",
      subtitle:
        "Three proprietary financial platforms designed to solve real market, allocation, and audit challenges — uniting quantitative rigor with refined execution.",
      openCaseStudy: "Explore Project",
      drawerClose: "Close",
      drawerArchitecture: "Vision, Concepts & Execution",
      drawerSpecs: "Key Highlights",
      drawerStack: "Technologies & Concepts",
      drawerInquiry: "Request a Live Walkthrough",
      items: [
        {
          id: "dame",
          index: "01",
          title: "DAME — Autonomous Quant Engine & Trading Terminal",
          subtitle: "Systematic Asset Allocation · Prop-Firm Risk Discipline · Native macOS Terminal",
          domain: "Quantitative Trading & Wealth Protection",
          featured: true,
          lead: "A personal institutional-grade trading desk built from the ground up: combining systematic momentum, macro-regime protection, and prop-firm risk discipline inside a sleek native macOS terminal.",
          overview:
            "Most retail algorithms chase returns and blow up in the first market crash. DAME was engineered with the opposite philosophy: capital preservation first, compounded discipline second. Tested across 21 years of market cycles — including 2008, 2020, and 2022 — its dual-momentum and macro-filter engine cuts maximum drawdown by more than half compared to the S&P 500, while running autonomously on live paper capital through a dedicated Bloomberg-inspired macOS desktop app.",
          headlineMetrics: [
            {
              label: "Crisis Protection (21Y)",
              value: "-24.95%",
              context: "Max drawdown vs. -55.19% on SPY — 54.8% risk reduction",
            },
            {
              label: "Net Compounding",
              value: "+8.37% / yr",
              context: "Unlevered (1.0x), net of transaction costs · 0.61 Sharpe",
            },
            {
              label: "Live Paper Capital",
              value: "$104,705.49",
              context: "+4.71% net gain on $100,000 live paper deployment",
            },
            {
              label: "Reliability Standard",
              value: "254 Checks",
              context: "End-to-end automated validation with zero failures",
            },
          ],
          architecture: [
            {
              heading: "Capturing Market Leadership, Avoiding Bear Markets",
              body: "Every evening before the US close, DAME scans the nine core sectors of the US economy to hold only the two strongest momentum leaders — avoiding unnecessary trades when leadership holds. Whenever the broader market enters a bearish regime (below its 200-day trend), the engine automatically shifts to defensive cash equivalents.",
            },
            {
              heading: "Institutional Risk Guardrails & Prop-Firm DNA",
              body: "Born from prop-firm futures risk engineering (CME MES/MNQ), DAME embeds strict downside protection: a dynamic 10% trailing stop from peak equity, an intraday market-crash circuit breaker, and full Monte Carlo & walk-forward stress testing.",
            },
            {
              heading: "A Native Bloomberg-Style Desktop Terminal",
              body: "No messy scripts or browser tabs: DAME runs as a dedicated macOS desktop application powered by a resilient local backend and autonomous scheduler — seamlessly handling market opens, broker maintenance windows, and real-time portfolio telemetry.",
            },
          ],
          specifications: [
            { key: "Validation Horizon", value: "21 Years (2005 — 2026 · 5,511 sessions)" },
            { key: "Risk-Adjusted Edge", value: "-24.95% MaxDD vs. -55.19% S&P 500" },
            { key: "Execution Philosophy", value: "Zero lookahead · 1.0x unlevered · 5 bps fees" },
            { key: "Live Simulation", value: "Alpaca Markets Paper ($104,705.49 NAV)" },
            { key: "User Experience", value: "Native macOS App (DAME Terminal) + Daemon" },
            { key: "Quality Assurance", value: "254 automated unit & UI tests (100% pass)" },
          ],
          stack: [
            "Python",
            "Quantitative Momentum",
            "Macro Regime Filtering",
            "FastAPI",
            "Alpaca & Tradovate APIs",
            "Monte Carlo Stress Testing",
            "macOS Native App",
          ],
          v11Note:
            "Interactive 21-year equity & drawdown curve module scheduled for V1.1.",
        },
        {
          id: "mini-aladdin",
          index: "02",
          title: "Mini-ALADDIN",
          subtitle: "Global Macro Intelligence & Portfolio Optimization",
          domain: "Multi-Asset Allocation & Macro Research",
          lead: "Inspired by BlackRock’s Aladdin: a unified macro-financial engine that connects global markets with Federal Reserve economic data to build more resilient, correlation-aware portfolios.",
          overview:
            "Institutional portfolio managers never look at equities in isolation — they read rates, inflation, commodities, and volatility together. Mini-ALADDIN bridges that gap by synchronizing cross-asset market data with live Federal Reserve macroeconomic indicators, then applying Ledoit-Wolf statistical shrinkage to eliminate correlation noise and construct balanced allocations.",
          headlineMetrics: [
            {
              label: "Global Scope",
              value: "Multi-Asset",
              context: "Equities, ETFs, Gold, Oil, FX, VIX, US 10Y & Bitcoin",
            },
            {
              label: "Macro Radar",
              value: "FED / FRED",
              context: "Yield curve (10Y-2Y), unemployment & inflation synced daily",
            },
            {
              label: "Allocation Math",
              value: "Ledoit-Wolf",
              context: "Covariance shrinkage for stable institutional weights",
            },
          ],
          architecture: [
            {
              heading: "Unified Market & Federal Reserve Data Lake",
              body: "Automatically gathers and aligns global asset classes alongside key US macroeconomic drivers from the St. Louis Fed — creating a clean, high-speed research foundation for regime and correlation studies.",
            },
            {
              heading: "Noise-Resistant Portfolio Construction",
              body: "Traditional Markowitz optimization often breaks down under noisy market correlations. By applying Ledoit-Wolf covariance shrinkage, Mini-ALADDIN stabilizes risk estimates and produces cleaner, more reliable asset weights.",
            },
          ],
          specifications: [
            { key: "Core Inspiration", value: "Institutional Risk & Allocation Platforms" },
            { key: "Market Universe", value: "Equities, Sector ETFs, FX, Commodities, Rates" },
            { key: "Macro Signals", value: "US Yield Curve (T10Y2Y) · Unemployment · CPI" },
            { key: "Quantitative Model", value: "Ledoit-Wolf Covariance Shrinkage" },
          ],
          stack: [
            "Python",
            "Modern Portfolio Theory",
            "Ledoit-Wolf Shrinkage",
            "Federal Reserve (FRED)",
            "Parquet Data Lake",
            "Pandas / NumPy",
          ],
          v11Note:
            "Interactive correlation heatmap & efficient frontier module scheduled for V1.1.",
        },
        {
          id: "benford-detector",
          index: "03",
          title: "Benford Detector",
          subtitle: "Forensic Financial Statement & Fraud Screening",
          domain: "Statutory Audit & Forensic Analytics",
          lead: "Turning a mathematical law into an instant audit superpower: enter any stock ticker to screen years of financial statements for subtle numerical anomalies.",
          overview:
            "In real-world financial data, leading digits are never distributed evenly — the number 1 appears roughly 30% of the time, while 9 appears under 5%. When figures are manipulated or artificially smoothed, that natural fingerprint breaks. Benford Detector automates the extraction of multi-year Income Statements, Balance Sheets, and Cash Flows to instantly spotlight statistical deviations for audit review.",
          headlineMetrics: [
            {
              label: "Zero Friction",
              value: "1 Ticker",
              context: "Instant multi-year P&L, Balance Sheet & Cash Flow scan",
            },
            {
              label: "Forensic Basis",
              value: "Benford’s Law",
              context: "Mathematical conformity benchmark across digits 1 to 9",
            },
            {
              label: "Audit Clarity",
              value: "Visual",
              context: "Interactive deviation charts built for rapid due diligence",
            },
          ],
          architecture: [
            {
              heading: "Automated Financial Statement Ingestion",
              body: "From a single company ticker and custom year window, the tool pulls, cleans, and structures hundreds of accounting line items across annual and trailing-twelve-month statements.",
            },
            {
              heading: "Instant Forensic Anomaly Screening",
              body: "Maps empirical leading-digit frequencies directly against Benford’s logarithmic curve (30.1% down to 4.6%), giving auditors an immediate visual diagnostic of where reported numbers diverge from expected patterns.",
            },
          ],
          specifications: [
            { key: "Audit Scope", value: "Income Statement · Balance Sheet · Cash Flow" },
            { key: "User Input", value: "Single Equity Ticker + Custom Horizon" },
            { key: "Mathematical Law", value: "Benford’s First-Digit Distribution" },
            { key: "Output", value: "Interactive Plotly & Matplotlib Conformity Charts" },
          ],
          stack: [
            "Python",
            "Benford’s Law",
            "Forensic Audit",
            "Financial Statement Analysis",
            "Plotly",
            "Pandas / NumPy",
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
      title: "Projets Phares & Recherche",
      subtitle:
        "Trois plateformes financières conçues pour répondre à de vrais enjeux de marché, d’allocation et d’audit — alliant rigueur quantitative et exécution soignée.",
      openCaseStudy: "Découvrir le projet",
      drawerClose: "Fermer",
      drawerArchitecture: "Vision, Concepts & Exécution",
      drawerSpecs: "Points Clés",
      drawerStack: "Technologies & Concepts",
      drawerInquiry: "Demander une présentation",
      items: [
        {
          id: "dame",
          index: "01",
          title: "DAME — Moteur Quantitatif & Terminal de Trading Autonome",
          subtitle: "Allocation Systématique · Discipline Prop-Firm · App Native macOS",
          domain: "Trading Quantitatif & Protection du Capital",
          featured: true,
          lead: "Un véritable desk de trading personnel bâti de zéro : alliant momentum sectoriel, filtre macroéconomique et gestion du risque prop-firm au sein d’un terminal desktop natif macOS.",
          overview:
            "La majorité des algorithmes cherchent la performance brute et s’effondrent au premier krach. DAME a été pensé à l’inverse : préserver le capital d’abord, composer la performance ensuite. Testé sur 21 ans de cycles boursiers — dont 2008, 2020 et 2022 — son moteur réduit le drawdown maximal de plus de moitié face au S&P 500, tout en opérant de manière autonome sur compte paper via une application macOS inspirée d’un terminal Bloomberg.",
          headlineMetrics: [
            {
              label: "Protection Crises (21 ans)",
              value: "-24,95%",
              context: "Drawdown max vs -55,19% SPY (-54,8% de risque en moins)",
            },
            {
              label: "Rendement Net Composé",
              value: "+8,37% / an",
              context: "Sans levier (1,0x), net de frais · Sharpe 0,61",
            },
            {
              label: "Capital Paper Actif",
              value: "$104,705.49",
              context: "+4,71% de gain net sur $100,000 déployés en continu",
            },
            {
              label: "Standard de Fiabilité",
              value: "254 Tests",
              context: "Validation automatisée bout-en-bout (0 échec)",
            },
          ],
          architecture: [
            {
              heading: "Capter les Leaders de Marché, Éviter les Krachs",
              body: "Chaque soir avant la clôture US, DAME analyse les 9 grands secteurs de l’économie américaine pour ne détenir que les 2 leaders les plus performants — sans rotation inutile quand les tendances tiennent. Dès que le marché global passe sous sa tendance long terme (SMA 200), le capital bascule automatiquement en position défensive.",
            },
            {
              heading: "Garde-Fous Institutionnels & ADN Prop-Firm",
              body: "Né d’une architecture de trading sur futures (CME MES/MNQ) calibrée pour les règles strictes des prop firms, DAME intègre un stop suiveur dynamique à 10 %, un coupe-circuit de krach intraday, ainsi que des simulations Monte Carlo et walk-forward.",
            },
            {
              heading: "Un Terminal Desktop Natif sur macOS",
              body: "Loin d’un simple script Python : DAME tourne comme une véritable application native macOS pilotée par un backend résilient et un daemon autonome — gérant automatiquement les ouvertures de marché, les maintenances courtier et la télémétrie en direct.",
            },
          ],
          specifications: [
            { key: "Horizon de Validation", value: "21 ans (2005 — 2026 · 5 511 séances)" },
            { key: "Avantage Risque", value: "-24,95% MaxDD vs -55,19% S&P 500" },
            { key: "Hypothèses Réalistes", value: "Zéro lookahead · Levier 1,0x · 5 bps de frais" },
            { key: "Déploiement Paper", value: "Alpaca Markets API ($104,705.49 NAV)" },
            { key: "Interface & Exécution", value: "App native macOS (DAME Terminal) + Daemon" },
            { key: "Assurance Qualité", value: "254 tests automatisés unitaires & UI (100 %)" },
          ],
          stack: [
            "Python",
            "Momentum Quantitatif",
            "Filtrage Macroéconomique",
            "FastAPI",
            "APIs Alpaca & Tradovate",
            "Stress Tests Monte Carlo",
            "App Native macOS",
          ],
          v11Note:
            "Module interactif de courbe d’équité et de drawdown sur 21 ans prévu en V1.1.",
        },
        {
          id: "mini-aladdin",
          index: "02",
          title: "Mini-ALADDIN",
          subtitle: "Intelligence Macro-Financière & Optimisation de Portefeuille",
          domain: "Allocation Multi-Actifs & Recherche Macro",
          lead: "Inspiré d’Aladdin de BlackRock : une plateforme qui croise les marchés mondiaux avec les indicateurs de la Réserve Fédérale pour bâtir des portefeuilles plus stables face aux corrélations.",
          overview:
            "Un gérant institutionnel ne regarde jamais les actions isolément — il lit les taux, l’inflation, les matières premières et la volatilité ensemble. Mini-ALADDIN réunit ces dimensions en synchronisant un Data Lake multi-actifs avec les séries macroéconomiques de la FED, puis applique le modèle statistique de Ledoit-Wolf pour stabiliser les allocations.",
          headlineMetrics: [
            {
              label: "Couverture Globale",
              value: "Multi-Actifs",
              context: "Actions, ETF, Or, Pétrole, FX, VIX, Taux US 10A & BTC",
            },
            {
              label: "Radar Macro",
              value: "FED / FRED",
              context: "Courbe des taux (10A-2A), chômage & inflation synchronisés",
            },
            {
              label: "Modèle d’Allocation",
              value: "Ledoit-Wolf",
              context: "Régularisation de covariance pour des poids robustes",
            },
          ],
          architecture: [
            {
              heading: "Data Lake Marchés & Réserve Fédérale",
              body: "Agrège et aligne automatiquement les grandes classes d’actifs mondiales avec les indicateurs clés de la FED de Saint-Louis, offrant un socle unifié pour l’analyse de régimes et de corrélations.",
            },
            {
              heading: "Allocation Résistante au Bruit Statistique",
              body: "L’optimisation de Markowitz classique est souvent instable face au bruit des marchés. Grâce au shrinkage de Ledoit-Wolf, Mini-ALADDIN lisse la matrice de covariance pour produire des pondérations plus fiables.",
            },
          ],
          specifications: [
            { key: "Inspiration", value: "Plateformes institutionnelles de gestion des risques" },
            { key: "Univers", value: "Actions, ETF sectoriels, FX, Matières premières, Taux" },
            { key: "Signaux Macro", value: "Courbe T10Y2Y · Chômage · Inflation CPI" },
            { key: "Méthode Quantitative", value: "Shrinkage de Covariance Ledoit-Wolf" },
          ],
          stack: [
            "Python",
            "Théorie Moderne du Portefeuille",
            "Ledoit-Wolf Shrinkage",
            "Federal Reserve (FRED)",
            "Parquet Data Lake",
            "Pandas / NumPy",
          ],
          v11Note:
            "Matrice de corrélation et frontière efficiente interactives prévues en V1.1.",
        },
        {
          id: "benford-detector",
          index: "03",
          title: "Benford Detector",
          subtitle: "Audit Forensique & Détection d’Anomalies Comptables",
          domain: "Audit Légal & Data Analytics Forensique",
          lead: "Transformer une loi mathématique en outil d’audit instantané : un simple ticker boursier suffit pour passer au crible des années d’états financiers et repérer les anomalies numériques.",
          overview:
            "Dans des données financières authentiques, le chiffre 1 apparaît en tête environ 30 % du temps, contre moins de 5 % pour le 9. Dès que des chiffres sont lissés ou manipulés, cette empreinte naturelle se déforme. Benford Detector automatise la collecte du compte de résultat, du bilan et des flux de trésorerie pour révéler visuellement tout écart statistique.",
          headlineMetrics: [
            {
              label: "Zéro Friction",
              value: "1 Ticker",
              context: "Scan instantané P&L, Bilan & Cash-Flow sur plusieurs années",
            },
            {
              label: "Base Forensique",
              value: "Loi de Benford",
              context: "Test mathématique de conformité sur les chiffres 1 à 9",
            },
            {
              label: "Lisibilité Audit",
              value: "Visuelle",
              context: "Graphiques interactifs ciblant immédiatement les écarts",
            },
          ],
          architecture: [
            {
              heading: "Collecte Automatisée des États Financiers",
              body: "À partir d’un seul symbole boursier et d’une fenêtre d’années choisie, l’outil extrait, nettoie et structure des centaines de lignes comptables issues des rapports annuels et trimestriels.",
            },
            {
              heading: "Diagnostic Visuel de Conformité",
              body: "Confronte les fréquences réelles des premiers chiffres à la courbe logarithmique théorique de Benford (de 30,1 % à 4,6 %), offrant aux auditeurs un indicateur rapide des zones à investiguer.",
            },
          ],
          specifications: [
            { key: "Périmètre d’Audit", value: "Compte de Résultat · Bilan · Cash-Flow" },
            { key: "Paramètres", value: "Ticker unique + Plage d’années libre" },
            { key: "Loi Mathématique", value: "Distribution Logarithmique de Benford" },
            { key: "Restitution", value: "Graphiques interactifs Plotly & Matplotlib" },
          ],
          stack: [
            "Python",
            "Loi de Benford",
            "Audit Forensique",
            "Analyse des États Financiers",
            "Plotly",
            "Pandas / NumPy",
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
