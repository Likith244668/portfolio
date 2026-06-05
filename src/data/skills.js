// Grouped by capability rather than a flat cloud — reads as deliberate, not decorative.
// Mirrors the résumé's skill matrix.

export const skillGroups = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "SQL", "Python"],
  },
  {
    label: "Frontend & Mobile",
    items: ["React", "React Native", "Next.js", "Vite", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    label: "APIs & Backend",
    items: ["REST APIs", "GraphQL", "Apollo Client", "HotChocolate", ".NET Core"],
  },
  {
    label: "Databases",
    items: ["MySQL", "Azure SQL", "Firebase", "Firestore"],
  },
  {
    label: "Cloud & DevOps",
    items: ["GCP", "GitHub Actions", "CI/CD", "Git"],
  },
  {
    label: "Craft & Tools",
    items: ["Figma", "Jaspersoft BI", "VS Code"],
  },
];

// Flat list powering the marquee ticker.
export const skillTicker = skillGroups.flatMap((g) => g.items);
