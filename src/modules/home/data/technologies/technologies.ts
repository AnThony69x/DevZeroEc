// Tecnologías por categoría. Los nombres propios no se traducen; título y descripción de cada
// categoría: messages/*.json → Technologies.groups.<id>.
// Lista confirmada por el equipo. No añadir nada que no puedan entregar (docs/01-producto/contenido-provisional.md).

export type TechnologyIcon =
  | "monitor"
  | "server"
  | "database"
  | "smartphone"
  | "cloud"
  | "brain-circuit"
  | "hammer";

export const TECHNOLOGY_GROUPS = [
  {
    id: "frontend",
    icon: "monitor",
    items: ["React", "Next.js", "Vue", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "backend",
    icon: "server",
    items: ["Node.js", "NestJS", "Python", "Laravel"],
  },
  {
    id: "database",
    icon: "database",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    id: "mobile",
    icon: "smartphone",
    items: ["React Native", "Flutter"],
  },
  {
    id: "cloud",
    icon: "cloud",
    items: ["AWS", "Docker", "Vercel", "GitHub Actions"],
  },
  {
    id: "ai",
    icon: "brain-circuit",
    items: ["OpenAI API", "Python", "TensorFlow", "Pandas"],
  },
  {
    id: "tools",
    icon: "hammer",
    items: ["Git", "GitHub", "Figma"],
  },
] as const satisfies readonly {
  id: string;
  icon: TechnologyIcon;
  items: readonly string[];
}[];

export type TechnologyGroupId = (typeof TECHNOLOGY_GROUPS)[number]["id"];
