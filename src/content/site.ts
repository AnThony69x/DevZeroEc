// Datos estructurales NO traducibles del sitio. El texto visible vive en messages/*.json.

export const SITE = {
  name: "DevZeroEc",
} as const;

/**
 * Navegación principal. `id` es la clave de traducción en el namespace `Nav`.
 * Los anclas apuntan a las secciones de la landing (fase 3) y /contact (fase 6):
 * hasta entonces los enlaces no tienen destino.
 */
export const NAV_ITEMS = [
  { id: "services", href: "/#services" },
  { id: "technologies", href: "/#technologies" },
  { id: "projects", href: "/#projects" },
  { id: "process", href: "/#process" },
  { id: "contact", href: "/contact" },
] as const;
