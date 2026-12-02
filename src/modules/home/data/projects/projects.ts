// Proyectos REALES: no se inventan. Texto: messages/*.json → Projects.items.<slug>.
// Mientras la lista esté vacía, la sección y su enlace de navegación no se muestran.

export interface ProjectItem {
  slug: string;
  /** "own": proyecto propio; "academic" o "experiment" cuando lo sea; "client" solo si hubo un cliente. */
  kind: "own" | "academic" | "experiment" | "client";
  technologies: readonly string[];
  /** Captura REAL del producto, bajo /public (1440×900). */
  image: string;
  /** Enlace público, si existe. */
  url?: string;
}

// El primero de la lista es el destacado.
export const PROJECTS = [
  {
    slug: "tableos",
    kind: "own",
    image: "/images/projects/tableos.webp",
    url: "https://tableos.lat/",
    // Su web no publica el stack: no se inventa.
    technologies: [],
  },
  {
    slug: "devzeroec",
    kind: "own",
    image: "/images/projects/devzeroec.webp",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "next-intl"],
  },
] as const satisfies readonly ProjectItem[];

export type ProjectSlug = (typeof PROJECTS)[number]["slug"];
