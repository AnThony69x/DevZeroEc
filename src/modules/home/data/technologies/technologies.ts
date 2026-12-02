// Tecnologías de la franja, sin repetir. Son nombres propios: no se traducen.
// Lista confirmada por el equipo. No añadir nada que no puedan entregar (docs/01-producto/contenido-provisional.md).

export const TECHNOLOGIES = [
  "React",
  "Next.js",
  "Vue",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "NestJS",
  "Python",
  "Laravel",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Redis",
  "React Native",
  "Flutter",
  "AWS",
  "Docker",
  "Vercel",
  "GitHub Actions",
  "OpenAI API",
  "TensorFlow",
  "Pandas",
  "Git",
  "GitHub",
  "Figma",
] as const;

/**
 * Logo local (public/tech/<archivo>.svg, Devicon, MIT) de cada tecnología. Sin entrada = icono genérico:
 * AWS y OpenAI exigen permiso escrito para usar su logo (ADR-0018).
 */
export const TECHNOLOGY_LOGOS: Readonly<Record<string, string>> = {
  React: "react",
  "Next.js": "nextjs",
  Vue: "vuejs",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwindcss",
  "Node.js": "nodejs",
  NestJS: "nestjs",
  Python: "python",
  Laravel: "laravel",
  PostgreSQL: "postgresql",
  MySQL: "mysql",
  MongoDB: "mongodb",
  Redis: "redis",
  "React Native": "reactnative",
  Flutter: "flutter",
  Docker: "docker",
  Vercel: "vercel",
  "GitHub Actions": "githubactions",
  TensorFlow: "tensorflow",
  Pandas: "pandas",
  Git: "git",
  GitHub: "github",
  Figma: "figma",
};
