// Datos estructurales NO traducibles del sitio. El texto visible vive en messages/*.json.
import { PROJECTS } from "./projects";

export const SITE = {
  name: "DevZeroEc",
} as const;

/**
 * Navegación principal. `id` es la clave de traducción en el namespace `Nav`, y también el ancla
 * de la sección en la landing. "projects" solo aparece cuando hay proyectos reales.
 * /contact llega en la fase 6: hasta entonces ese enlace no tiene destino.
 */
const ALL_NAV_ITEMS = [
  { id: "about", href: "/#about" },
  { id: "services", href: "/#services" },
  { id: "technologies", href: "/#technologies" },
  { id: "projects", href: "/#projects" },
  { id: "process", href: "/#process" },
  { id: "contact", href: "/contact" },
] as const;

export const NAV_ITEMS = ALL_NAV_ITEMS.filter(
  (item) => item.id !== "projects" || PROJECTS.length > 0,
);
