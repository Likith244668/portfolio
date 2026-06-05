// Authored "interview transcript" content for the Ask Likith assistant.
// Answers are pre-written in Likith's first-person voice from the real data in
// site.js / experience.js. Project chips and contact details are read live from
// those modules at render time — nothing is duplicated here beyond the prose.

import { matchIntent as runMatch } from "../lib/intent.js";

export const intents = [
  {
    id: "projects",
    priority: 2,
    keywords: [
      "project", "projects", "work", "built", "build", "cropwings",
      "open-market", "gofytt", "drone", "best", "showcase", "portfolio",
    ],
    deepLinkId: "work",
    projectIds: ["cropwings", "open-market", "gofytt"],
    answer:
      "I'm proudest of CropWings — a cross-platform React Native app that lets farmers schedule and manage drone-based crop spraying in real field conditions. I've also built Open-Market.ag, an agricultural stock exchange, and freelance work like GoFytt. Want the details?",
    action: { type: "scroll", label: "Jump to the work", id: "work" },
  },
  {
    id: "stack",
    priority: 1,
    keywords: [
      "stack", "tech", "tools", "skills", "technologies", "language",
      "languages", "framework", "frontend", "react", "typescript", "use",
    ],
    deepLinkId: "skills",
    answer:
      "Frontend-first: React, React Native, Next.js and TypeScript day to day, styled with Tailwind. On the data side I wire GraphQL + Apollo Client to .NET Core services and Azure SQL, with some MySQL, Firebase and CI/CD on GitHub Actions.",
    action: { type: "scroll", label: "See the full stack", id: "skills" },
  },
  {
    id: "architecture",
    priority: 3,
    keywords: [
      "architecture", "decision", "why", "graphql", "apollo", "caching",
      "design", "approach", "trade", "tradeoff", "dotnet", ".net",
    ],
    answer:
      "On CropWings I chose GraphQL with Apollo Client over raw fetch so the field app could fetch exactly what each screen needs and lean on Apollo's normalized cache — fewer round-trips and snappier offline-ish behaviour on patchy rural networks. Apollo talks to .NET Core services backed by Azure SQL, and I keep the UI consistent with a library of reusable React Native components.",
  },
  {
    id: "availability",
    priority: 4,
    keywords: [
      "available", "availability", "hiring", "hire", "work", "open",
      "freelance", "job", "opportunity", "free",
    ],
    deepLinkId: "contact",
    answer:
      "Yes — I'm open to new opportunities right now. I'm based in Hyderabad (GMT+5:30) and comfortable working remotely.",
    showAvailableDot: true,
    cta: { label: "Start a conversation" },
  },
  {
    id: "contact",
    priority: 2,
    keywords: [
      "contact", "email", "reach", "linkedin", "connect", "message", "dm", "hello",
    ],
    deepLinkId: "contact",
    answer:
      "Easiest is email — likithkalyan2k01@gmail.com — or find me on LinkedIn. I usually reply within a day.",
    cta: { label: "Email me" },
  },
  {
    id: "about",
    priority: 1,
    keywords: [
      "who", "about", "you", "yourself", "background", "experience",
      "years", "bio", "located", "where", "timezone",
    ],
    deepLinkId: "about",
    answer:
      "I'm Likith — a frontend-focused software engineer with 2+ years shipping production web and mobile apps, currently building CropWings out of Hyderabad. I like owning a feature end to end, from component architecture to API integration.",
    action: { type: "scroll", label: "More about me", id: "about" },
  },
];

export const synonyms = {
  tech: ["stack", "tools", "technologies"],
  hire: ["available", "open", "freelance", "opportunity"],
  located: ["where", "timezone", "based", "location"],
  why: ["architecture", "decision", "reason", "approach"],
};

export const FALLBACK = {
  trace: "no confident route",
  answer:
    "I don't have a scripted answer for that one — but here's what I can walk you through. Pick a thread below, or just email me.",
  reoffer: true,
};

// Suggested prompts (labels submitted verbatim).
export const prompts = [
  "Tell me about your projects",
  "What’s your stack?",
  "Explain an architecture decision",
  "Show your best work",
  "Are you available?",
];

/**
 * Convenience re-export so callers can `matchIntent(input)` against this catalog
 * without re-passing the data each time. Pure — see src/lib/intent.js.
 */
export const matchIntent = (input) => runMatch(input, intents, synonyms);
