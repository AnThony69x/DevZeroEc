// Proyectos reales. VACÍO A PROPÓSITO: no se inventan proyectos (docs/05-modulos/projects, ADR-0002).
// Mientras no haya ninguno, la sección y su enlace de navegación no se muestran.
//
// Para añadir uno: 1) una entrada aquí; 2) su título y resumen en messages/es.json y en.json
// → Projects.items.<slug>.title / .summary. El tipado impide olvidarse del texto.

export interface ProjectItem {
  slug: string;
  /** Ruta bajo /public/images/projects/ */
  image: string;
  technologies: readonly string[];
  url?: string;
}

export const PROJECTS = [] as const satisfies readonly ProjectItem[];

export type ProjectSlug = (typeof PROJECTS)[number]["slug"];
