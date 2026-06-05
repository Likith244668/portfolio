// Engineering mind-map — "Stratum" ledger.
// The same six capability groups as skills.js, but each tech node resolves to the
// real systems it powered (project ids from experience.js — the single source of
// truth) plus one terse architecture decision. resolveCount MUST equal usedIn.length.
//
// Project ids referenced here exist in src/data/experience.js:
//   cropwings, open-market, cropwings-website, gofytt, bheemas, bi-reporting, apssdc

// Six ordered categories mirroring skillGroups labels. `count` = number of tech
// nodes filed under each category (drives the rail's "N tech" chip).
export const categories = [
  { id: "languages", label: "Languages", count: 4 },
  { id: "frontend", label: "Frontend & Mobile", count: 7 },
  { id: "apis", label: "APIs & Backend", count: 5 },
  { id: "databases", label: "Databases", count: 4 },
  { id: "cloud", label: "Cloud & DevOps", count: 4 },
  { id: "craft", label: "Craft & Tools", count: 3 },
];

// Flat keyed map: tech id -> grounded metadata. Ordered within each category so the
// listbox and the wire geometry share one sequence. decision <= 160 chars.
export const techNodes = {
  // --- Languages -----------------------------------------------------------
  javascript: {
    id: "javascript",
    label: "JavaScript",
    category: "languages",
    resolveCount: 3,
    usedIn: ["bheemas", "gofytt", "apssdc"],
    decision:
      "The through-line across every build — from training projects to shipped client sites, the language the rest of the stack composes on top of.",
    co: ["TypeScript", "React", "HTML5"],
  },
  typescript: {
    id: "typescript",
    label: "TypeScript",
    category: "languages",
    resolveCount: 2,
    usedIn: ["cropwings", "open-market"],
    decision:
      "Typed the React Native surface so shared components stay safe to refactor as CropWings and Open-Market.ag grow.",
    co: ["JavaScript", "React Native", "GraphQL"],
  },
  sql: {
    id: "sql",
    label: "SQL",
    category: "languages",
    resolveCount: 2,
    usedIn: ["bi-reporting", "open-market"],
    decision:
      "Authored and tuned complex SQL against MySQL to power BI reports and improve retrieval performance.",
    co: ["MySQL", "Azure SQL", "ETL"],
  },
  python: {
    id: "python",
    label: "Python",
    category: "languages",
    resolveCount: 1,
    usedIn: ["bi-reporting"],
    decision:
      "Scripted data-processing and ETL steps to move raw datasets between systems before they hit the reporting layer.",
    co: ["SQL", "ETL", "MySQL"],
  },

  // --- Frontend & Mobile ---------------------------------------------------
  react: {
    id: "react",
    label: "React",
    category: "frontend",
    resolveCount: 2,
    usedIn: ["bheemas", "gofytt"],
    decision:
      "Component-driven, mobile-first builds with reusable section blocks so layouts stay consistent across breakpoints.",
    co: ["JavaScript", "Tailwind CSS", "Next.js"],
  },
  "react-native": {
    id: "react-native",
    label: "React Native",
    category: "frontend",
    resolveCount: 2,
    usedIn: ["cropwings", "open-market"],
    decision:
      "Built one reusable RN component library so CropWings and Open-Market.ag share UI and ship faster on low-end Android.",
    co: ["GraphQL", "Apollo Client", ".NET Core"],
  },
  nextjs: {
    id: "nextjs",
    label: "Next.js",
    category: "frontend",
    resolveCount: 2,
    usedIn: ["cropwings-website", "gofytt"],
    decision:
      "Server-rendered marketing sites for SEO and fast first paint; content-driven reusable sections per page.",
    co: ["React", "Tailwind CSS"],
  },
  vite: {
    id: "vite",
    label: "Vite",
    category: "frontend",
    resolveCount: 1,
    usedIn: ["gofytt"],
    decision:
      "Fast dev server and lean production bundles to keep the iteration loop tight on the fitness platform build.",
    co: ["React", "Vercel"],
  },
  tailwind: {
    id: "tailwind",
    label: "Tailwind CSS",
    category: "frontend",
    resolveCount: 1,
    usedIn: ["cropwings-website"],
    decision:
      "Utility-first styling to assemble responsive marketing sections quickly without a growing custom stylesheet.",
    co: ["React", "Next.js"],
  },
  html5: {
    id: "html5",
    label: "HTML5",
    category: "frontend",
    resolveCount: 2,
    usedIn: ["bheemas", "apssdc"],
    decision:
      "Semantic, accessible markup as the base layer for every responsive build — structure before style.",
    co: ["CSS3", "JavaScript"],
  },
  css3: {
    id: "css3",
    label: "CSS3",
    category: "frontend",
    resolveCount: 2,
    usedIn: ["bheemas", "apssdc"],
    decision:
      "Responsive layout and motion tuned for clean alignment and spacing across devices, mobile-first.",
    co: ["HTML5", "Tailwind CSS"],
  },

  // --- APIs & Backend ------------------------------------------------------
  rest: {
    id: "rest",
    label: "REST APIs",
    category: "apis",
    resolveCount: 1,
    usedIn: ["open-market"],
    decision:
      "Wired real-time pricing and trade-management endpoints into the marketplace client with the product team.",
    co: ["React Native", "Spring Boot", "MySQL Cluster"],
  },
  graphql: {
    id: "graphql",
    label: "GraphQL",
    category: "apis",
    resolveCount: 1,
    usedIn: ["cropwings"],
    decision:
      "Field-level queries kept the mobile payloads lean — fetch only what each scheduling screen actually renders.",
    co: ["Apollo Client", "HotChocolate", ".NET Core"],
  },
  "apollo-client": {
    id: "apollo-client",
    label: "Apollo Client",
    category: "apis",
    resolveCount: 1,
    usedIn: ["cropwings"],
    decision:
      "Leaned on a normalized Apollo cache and field-level queries to cut redundant fetches and keep marketplace lists smooth.",
    co: ["GraphQL", "React Native"],
  },
  hotchocolate: {
    id: "hotchocolate",
    label: "HotChocolate",
    category: "apis",
    resolveCount: 1,
    usedIn: ["cropwings"],
    decision:
      "The .NET GraphQL server the RN client talked to — schema-first, so the mobile and backend teams moved in lockstep.",
    co: ["GraphQL", ".NET Core", "Azure SQL"],
  },
  dotnet: {
    id: "dotnet",
    label: ".NET Core",
    category: "apis",
    resolveCount: 1,
    usedIn: ["cropwings"],
    decision:
      "Wired the RN client to HotChocolate/.NET Core services on Azure SQL with the backend team.",
    co: ["Azure SQL", "GraphQL", "HotChocolate"],
  },

  // --- Databases -----------------------------------------------------------
  mysql: {
    id: "mysql",
    label: "MySQL",
    category: "databases",
    resolveCount: 2,
    usedIn: ["open-market", "bi-reporting"],
    decision:
      "From a MySQL Cluster behind the exchange to the raw datasets feeding BI dashboards — the relational workhorse.",
    co: ["SQL", "Azure SQL", "ETL"],
  },
  "azure-sql": {
    id: "azure-sql",
    label: "Azure SQL",
    category: "databases",
    resolveCount: 2,
    usedIn: ["cropwings", "open-market"],
    decision:
      "The managed SQL store behind the .NET Core services the mobile clients read from across both CropWings products.",
    co: [".NET Core", "MySQL Cluster", "GraphQL"],
  },
  firebase: {
    id: "firebase",
    label: "Firebase",
    category: "databases",
    resolveCount: 1,
    usedIn: ["gofytt"],
    decision:
      "Backed lightweight auth and content needs without standing up a full backend on the freelance build.",
    co: ["Firestore", "React"],
  },
  firestore: {
    id: "firestore",
    label: "Firestore",
    category: "databases",
    resolveCount: 1,
    usedIn: ["gofytt"],
    decision:
      "Document storage for dynamic content blocks — read straight into the client with minimal plumbing.",
    co: ["Firebase", "React"],
  },

  // --- Cloud & DevOps ------------------------------------------------------
  gcp: {
    id: "gcp",
    label: "GCP",
    category: "cloud",
    resolveCount: 1,
    usedIn: ["gofytt"],
    decision:
      "Hosting and managed services for the fitness platform — infrastructure that scales without hand-tending servers.",
    co: ["Vercel", "CI/CD"],
  },
  "github-actions": {
    id: "github-actions",
    label: "GitHub Actions",
    category: "cloud",
    resolveCount: 2,
    usedIn: ["cropwings-website", "gofytt"],
    decision:
      "Pipelines that build, check, and deploy on push — releases stay repeatable instead of manual.",
    co: ["CI/CD", "Git", "Vercel"],
  },
  cicd: {
    id: "cicd",
    label: "CI/CD",
    category: "cloud",
    resolveCount: 2,
    usedIn: ["cropwings-website", "gofytt"],
    decision:
      "Automated the path from commit to live site so shipping is a push, not a checklist.",
    co: ["GitHub Actions", "Git"],
  },
  git: {
    id: "git",
    label: "Git",
    category: "cloud",
    resolveCount: 3,
    usedIn: ["cropwings", "open-market", "bheemas"],
    decision:
      "Branch-per-feature version control underpinning every shipped project — the baseline collaboration layer.",
    co: ["GitHub Actions", "CI/CD"],
  },

  // --- Craft & Tools -------------------------------------------------------
  figma: {
    id: "figma",
    label: "Figma",
    category: "craft",
    resolveCount: 1,
    usedIn: ["cropwings"],
    decision:
      "Translated Figma flows into the reusable RN component library — design and code stayed in sync as screens evolved.",
    co: ["React Native", "UI/UX"],
  },
  jaspersoft: {
    id: "jaspersoft",
    label: "Jaspersoft BI",
    category: "craft",
    resolveCount: 1,
    usedIn: ["bi-reporting"],
    decision:
      "Built interactive dashboards in Jaspersoft (HTML/CSS), turning raw MySQL datasets into clear, navigable reports.",
    co: ["MySQL", "SQL", "ETL"],
  },
  vscode: {
    id: "vscode",
    label: "VS Code",
    category: "craft",
    resolveCount: 3,
    usedIn: ["cropwings", "gofytt", "bheemas"],
    decision:
      "The daily editor across mobile and web work — one tuned setup carried between every project on this list.",
    co: ["Git", "JavaScript"],
  },
};

// Ordered tech ids per category — single source of order for the listbox + wires.
export const categoryNodes = {
  languages: ["javascript", "typescript", "sql", "python"],
  frontend: ["react", "react-native", "nextjs", "vite", "tailwind", "html5", "css3"],
  apis: ["rest", "graphql", "apollo-client", "hotchocolate", "dotnet"],
  databases: ["mysql", "azure-sql", "firebase", "firestore"],
  cloud: ["gcp", "github-actions", "cicd", "git"],
  craft: ["figma", "jaspersoft", "vscode"],
};

// Signature node per category — the one auto-selected when a category opens, and the
// reverse-link target when a project chip names that project's lead tech.
export const categorySignature = {
  languages: "javascript",
  frontend: "react",
  apis: "graphql",
  databases: "mysql",
  cloud: "git",
  craft: "figma",
};

// Reverse-link map: project id -> the signature tech to jump to when its chip is
// clicked inside the panel. Grounded in each project's lead technology.
export const projectSignatureTech = {
  cropwings: "react-native",
  "open-market": "react-native",
  "cropwings-website": "nextjs",
  gofytt: "nextjs",
  bheemas: "react",
  "bi-reporting": "jaspersoft",
  apssdc: "javascript",
};
