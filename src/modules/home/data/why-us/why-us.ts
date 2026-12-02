// Motivos de «Por qué nosotros». Texto: messages/*.json → WhyUs.reasons.<id>. CONTENIDO PROVISIONAL.
export type ReasonIcon = "layers" | "eye" | "gauge" | "life-buoy";

export const REASONS = [
  { id: "architecture", icon: "layers" },
  { id: "transparency", icon: "eye" },
  { id: "performance", icon: "gauge" },
  { id: "support", icon: "life-buoy" },
] as const satisfies readonly { id: string; icon: ReasonIcon }[];
