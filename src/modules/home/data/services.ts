// Estructura no traducible de los servicios. Título y resumen: messages/*.json → Services.items.<slug>.
// CONTENIDO PROVISIONAL: la lista real está por definir (docs/01-producto/contenido-provisional.md).

export type ServiceIcon =
  "globe" | "smartphone" | "wrench" | "plug" | "pen-tool" | "compass";

export const SERVICES = [
  { slug: "web", icon: "globe" },
  { slug: "mobile", icon: "smartphone" },
  { slug: "custom", icon: "wrench" },
  { slug: "integrations", icon: "plug" },
  { slug: "design", icon: "pen-tool" },
  { slug: "consulting", icon: "compass" },
] as const satisfies readonly { slug: string; icon: ServiceIcon }[];

export type ServiceSlug = (typeof SERVICES)[number]["slug"];
