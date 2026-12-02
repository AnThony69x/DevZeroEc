// Datos estructurales NO traducibles del sitio. El texto visible vive en messages/*.json.
export const SITE = {
  name: "DevZeroEc",
} as const;

/**
 * Navegación principal. `id` es la clave de traducción en el namespace `Nav`; los enlaces `/#x` son anclas
 * de la landing. "projects" solo se muestra cuando hay proyectos reales: `navItems(hasProjects)`.
 * "contact" se pinta como botón destacado en la barra.
 */
export const NAV_ITEMS = [
  { id: "about", href: "/about" },
  { id: "services", href: "/services" },
  { id: "technologies", href: "/#technologies" },
  { id: "projects", href: "/#projects" },
  { id: "process", href: "/#process" },
  { id: "faq", href: "/#faq" },
  { id: "contact", href: "/contact" },
] as const;

export function navItems(hasProjects: boolean) {
  return NAV_ITEMS.filter((item) => item.id !== "projects" || hasProjects);
}
