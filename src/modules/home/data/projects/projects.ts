// Proyectos REALES: no se inventan. Texto: messages/*.json → Projects.items.<slug>.
// Mientras la lista esté vacía, la sección y su enlace de navegación no se muestran.

export interface ProjectItem {
  slug: string;
  /** "own": proyecto propio; "academic" o "experiment" cuando lo sea; "client" solo si hubo un cliente. */
  kind: "own" | "academic" | "experiment" | "client";
  technologies: readonly string[];
  /** Enlace público, si existe. */
  url?: string;
}

export const PROJECTS = [
  {
    slug: "devzeroec",
    kind: "own",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "next-intl"],
  },
] as const satisfies readonly ProjectItem[];

export type ProjectSlug = (typeof PROJECTS)[number]["slug"];
