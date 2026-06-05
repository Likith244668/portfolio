// Curated flagship case studies — a deliberate subset of the full timeline in
// data/experience.js. The Experience section still renders the complete chronology
// (incl. APSSDC training); this is the deep-dive surface. ids are reused from
// experience.js verbatim so the two stay in sync. Copy is authored from the real
// experience summaries/highlights — honest, qualitative, no invented metrics.

export const caseStudies = [
  {
    id: "cropwings",
    title: "CropWings — Agricultural Drone Platform",
    year: "2024",
    caseNo: "01",
    device: "phone",
    problem:
      "Farmers had no reliable way to schedule and track drone-based crop spraying in real-world field conditions, on the low-end phones and patchy connectivity they actually use.",
    approach:
      "A cross-platform React Native client wired to GraphQL through Apollo Client for efficient fetching and caching, backed by .NET Core services on Azure SQL.",
    built:
      "The full scheduling-to-spraying flow plus a library of reusable, component-based React Native UI elements that standardise the interface and speed up new screens.",
    impact:
      "Field-ready on iOS and Android from one codebase, with a standardised component system that cut build time on every new screen.",
    metrics: [
      { label: "FIELD-READY", value: "iOS + Android" },
      { label: "DATA LAYER", value: "GraphQL cache" },
      { label: "UI", value: "Reusable lib" },
    ],
    nodes: [
      { id: "client", label: "RN Client", tech: "React Native" },
      { id: "api", label: "GraphQL", tech: "Apollo Client" },
      { id: "svc", label: "Services", tech: ".NET Core" },
      { id: "store", label: "Data", tech: "Azure SQL" },
    ],
  },
  {
    id: "open-market",
    title: "Open-Market.ag — Agricultural Stock Exchange",
    year: "2025",
    caseNo: "02",
    device: "phone",
    problem:
      "Pulse trading was opaque and fragmented — farmers, traders, and buyers had no direct, transparent channel to set prices and settle trades.",
    approach:
      "A React Native and React.js front end over a Spring Boot service layer, with a MySQL Cluster and Azure SQL behind it for scale and resilience.",
    built:
      "Core trading features end-to-end — from interface to transaction flow — with real-time pricing, trade management, and secure settlement.",
    impact:
      "Widened market access and price transparency for the agricultural community, with layouts tuned to stay responsive across devices.",
    metrics: [
      { label: "PRICING", value: "Real-time" },
      { label: "SCOPE", value: "End-to-end" },
      { label: "REACH", value: "Multi-device" },
    ],
    nodes: [
      { id: "client", label: "Client", tech: "React Native" },
      { id: "api", label: "REST API", tech: "Spring Boot" },
      { id: "store", label: "Data", tech: "MySQL Cluster" },
    ],
  },
  {
    id: "cropwings-website",
    title: "CropWings — Official Website",
    year: "2026",
    caseNo: "03",
    device: "browser",
    link: "https://www.cropwings.com/",
    problem:
      "CropWings needed a public face for its crop-protection platform — one that presents its drone-spraying services and reach to farmers and partners without losing the brand.",
    approach:
      "A React and Next.js marketing site styled with Tailwind CSS, built content-driven and mobile-first so every section holds up across breakpoints.",
    built:
      "Reusable, content-driven sections for services, technology, and company information, tuned for page performance, load speed, and SEO.",
    impact:
      "A consistent, mobile-first experience that drives farmer and partner engagement and is built for stronger organic discovery.",
    metrics: [
      { label: "BUILD", value: "Content-driven" },
      { label: "DISCOVERY", value: "SEO-tuned" },
      { label: "LAYOUT", value: "Mobile-first" },
    ],
    nodes: [
      { id: "client", label: "Pages", tech: "Next.js" },
      { id: "ui", label: "UI", tech: "Tailwind CSS" },
      { id: "store", label: "Content", tech: "Sections" },
    ],
  },
  {
    id: "gofytt",
    title: "GoFytt — Fitness Platform",
    year: "2025",
    caseNo: "04",
    device: "browser",
    problem:
      "GoFytt and The 1% Fit Club needed a single responsive home for their vision, programs, community, and launch — with a flow that reads cleanly from top to bottom.",
    approach:
      "A React and Next.js build with a React Native surface, structured around an intuitive end-to-end user flow and deployed on Vercel.",
    built:
      "The full site layout and navigation, plus reusable components for media, testimonials, and content blocks across every section.",
    impact:
      "A fully responsive build shipped on Vercel, with refined spacing, alignment, and structure for a cleaner experience.",
    metrics: [
      { label: "DEPLOY", value: "Vercel" },
      { label: "COMPONENTS", value: "Reusable" },
      { label: "BUILD", value: "Responsive" },
    ],
    nodes: [
      { id: "client", label: "App", tech: "Next.js" },
      { id: "ui", label: "Components", tech: "React" },
      { id: "store", label: "Deploy", tech: "Vercel" },
    ],
  },
  {
    id: "bheemas",
    title: "Bheemas Indian Kitchen — Restaurant Website",
    year: "2026",
    caseNo: "05",
    device: "browser",
    link: "https://bheemasindiankitchen.com/",
    problem:
      "Bheemas Indian Kitchen needed a modern web presence — a clean menu, branding, and services experience that works first on the phone in a customer's hand.",
    approach:
      "A React build with a mobile-first UI, structured into clear sections and assembled from reusable components for consistent layout.",
    built:
      "Structured sections for the menu, branding, and services, with reusable components for scalability and a consistent layout across the site.",
    impact:
      "Intuitive navigation and tuned mobile performance that drive customer engagement across devices.",
    metrics: [
      { label: "UI", value: "Mobile-first" },
      { label: "STRUCTURE", value: "Reusable" },
      { label: "FOCUS", value: "Engagement" },
    ],
    nodes: [
      { id: "client", label: "Site", tech: "React" },
      { id: "ui", label: "Sections", tech: "JavaScript" },
      { id: "store", label: "Content", tech: "Menu" },
    ],
  },
  {
    id: "bi-reporting",
    title: "BI Reporting & Data Engineering",
    year: "2024",
    caseNo: "06",
    device: "dashboard",
    problem:
      "Business users were stuck with raw MySQL datasets and no clear way to read them — the data existed, but the reporting did not.",
    approach:
      "ETL and data-processing workflows feeding tuned SQL against MySQL, surfaced through interactive Jaspersoft dashboards built in HTML and CSS.",
    built:
      "Interactive BI dashboards plus optimised, complex SQL queries that power the reporting and improve retrieval performance.",
    impact:
      "Raw datasets turned into clear, navigable reports, with hands-on mapping of how data moves between systems end-to-end.",
    metrics: [
      { label: "PIPELINE", value: "ETL → SQL" },
      { label: "OUTPUT", value: "Jaspersoft" },
      { label: "QUERIES", value: "Optimised" },
    ],
    nodes: [
      { id: "client", label: "ETL", tech: "ETL" },
      { id: "store", label: "Store", tech: "MySQL" },
      { id: "svc", label: "Reports", tech: "Jaspersoft" },
      { id: "ui", label: "Dashboard", tech: "HTML/CSS" },
    ],
  },
];
