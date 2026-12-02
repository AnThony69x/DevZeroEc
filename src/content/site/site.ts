// Datos estructurales NO traducibles del sitio. El texto visible vive en messages/*.json.
export const SITE = {
  name: "DevZeroEc",
} as const;

/**
 * Navegación principal, en el orden de las secciones del inicio. `id` es la clave de traducción en `Nav`
 * y, en los enlaces `/#x`, también el ancla de la sección (y la página interna `/x`, si existe).
 * "projects" solo se muestra cuando hay proyectos reales: `navItems(hasProjects)`.
 * "contact" se pinta como botón destacado en la barra.
 */
export const NAV_ITEMS = [
  { id: "services", href: "/#services" },
  { id: "projects", href: "/#projects" },
  { id: "about", href: "/#about" },
  { id: "technologies", href: "/#technologies" },
  { id: "contact", href: "/contact" },
] as const;

export function navItems(hasProjects: boolean) {
  return NAV_ITEMS.filter((item) => item.id !== "projects" || hasProjects);
}

/** Canales de contacto directos. Vacíos hasta tener los datos reales: lo que no tenga valor no se muestra. */
export const CONTACT_CHANNELS = {
  /** Solo dígitos con código de país, p. ej. "593999999999". */
  whatsapp: "",
  email: "",
  /** URL completa del perfil. */
  linkedin: "",
};

export function contactChannels(channels: typeof CONTACT_CHANNELS) {
  const { whatsapp, email, linkedin } = channels;
  return [
    { id: "whatsapp" as const, href: whatsapp && `https://wa.me/${whatsapp}` },
    { id: "email" as const, href: email && `mailto:${email}` },
    { id: "linkedin" as const, href: linkedin },
  ].filter((channel) => channel.href);
}
