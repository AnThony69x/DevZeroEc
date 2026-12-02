// Principios de la sección "Nosotros". Texto: messages/*.json → About.principles.<id>.
// CONTENIDO PROVISIONAL (docs/01-producto/contenido-provisional.md).

export type PrincipleIcon = "shield-check" | "rocket" | "messages-square";

export const PRINCIPLES = [
  { id: "quality", icon: "shield-check" },
  { id: "delivery", icon: "rocket" },
  { id: "communication", icon: "messages-square" },
] as const satisfies readonly { id: string; icon: PrincipleIcon }[];

export type PrincipleId = (typeof PRINCIPLES)[number]["id"];
