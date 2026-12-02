// Misión, visión y enfoque de «Nosotros». Texto: messages/*.json → About.principles.<id>.
// Redacción propuesta, pendiente de confirmar (docs/01-producto/contenido-provisional.md).

export type PrincipleIcon = "target" | "eye" | "compass";

export const PRINCIPLES = [
  { id: "mission", icon: "target" },
  { id: "vision", icon: "eye" },
  { id: "approach", icon: "compass" },
] as const satisfies readonly { id: string; icon: PrincipleIcon }[];

export type PrincipleId = (typeof PRINCIPLES)[number]["id"];

/** Pilares del visual de nodos. Texto: About.pillars.<id>. */
export const PILLARS = ["engineering", "creativity", "innovation"] as const;

/** Pasos de «Nuestro enfoque»: hábitos de trabajo, no las fases del proceso. Texto: About.steps.<id>. */
export const APPROACH_STEPS = ["understand", "iterate", "communicate"] as const;
