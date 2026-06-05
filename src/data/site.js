// Single source of truth for identity, contact, and navigation.
// Presentation components read from here — content never lives in JSX.

export const profile = {
  name: "Likith Kalyan Gangisetty",
  shortName: "Likith Kalyan",
  initials: "LK",
  role: "Software Engineer",
  specialty: "Frontend & React Native Developer",
  focus: "Building CropWings",
  available: true,
  location: "Hyderabad, India",
  timezone: "GMT+5:30",
  email: "likithkalyan2k01@gmail.com",
  phone: "+91 9390360240",
  linkedin: "https://www.linkedin.com/in/likith-kalyan-gangisetty-0aba04266/",
  // Lead — used in the hero
  intro:
    "I'm a frontend-focused software engineer building production web and mobile apps in React, React Native, Next.js & TypeScript — currently shipping a cross-platform app that helps farmers manage drone-based crop spraying.",
  // Longer narrative — used in About
  bio: [
    "I'm a frontend-focused software engineer with 2+ years building production web and mobile applications in React, React Native, Next.js, and TypeScript — comfortable owning a feature from component architecture to API integration.",
    "Right now I'm building a cross-platform React Native app that lets farmers schedule and manage drone-based crop spraying in real-world field conditions — wiring GraphQL and Apollo Client to .NET Core services and Azure SQL, and standardising the interface with a library of reusable components.",
    "Before CropWings I worked across BI and data: building Jaspersoft dashboards on MySQL and tuning SQL and ETL pipelines. I hold a B.Tech in Computer Science from Audisankara Institute of Technology.",
  ],
};

export const stats = [
  { value: "2+", label: "Years building products" },
  { value: "10+", label: "Projects shipped" },
  { value: "20+", label: "Technologies in rotation" },
];

export const languages = [
  { name: "Telugu", level: "Native" },
  { name: "English", level: "Professional" },
  { name: "Hindi", level: "Working" },
];

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Stack" },
  { id: "system", label: "System" },
  { id: "work", label: "Work" },
  { id: "case-studies", label: "Cases" },
  { id: "contact", label: "Contact" },
];

export const socials = [
  { label: "LinkedIn", href: profile.linkedin, handle: "/likith-kalyan-gangisetty" },
  { label: "Email", href: `mailto:${profile.email}`, handle: profile.email },
  { label: "Phone", href: `tel:${profile.phone.replace(/\s/g, "")}`, handle: profile.phone },
];
