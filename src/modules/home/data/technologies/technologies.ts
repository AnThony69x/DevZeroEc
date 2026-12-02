// Tecnologías por categoría. Los nombres propios no se traducen; título y descripción de cada
// categoría: messages/*.json → Technologies.groups.<id>.
// CONTENIDO PROVISIONAL: selección inicial propuesta, falta confirmar cuáles dominan o usan de verdad
// (docs/01-producto/contenido-provisional.md). No mostrar nada que no trabajen.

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
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "backend",
    icon: "server",
    items: ["Node.js", "NestJS", "Python"],
  },
  {
    id: "database",
    icon: "database",
    items: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    id: "mobile",
    icon: "smartphone",
    items: ["React Native", "Flutter"],
  },
  {
    id: "cloud",
    icon: "cloud",
    items: ["AWS", "Docker", "Vercel"],
  },
  {
    id: "ai",
    icon: "brain-circuit",
    items: ["Python", "OpenAI", "TensorFlow"],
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
