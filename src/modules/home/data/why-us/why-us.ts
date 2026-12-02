// Pilares de «Por qué nosotros». Texto: messages/*.json → WhyUs.reasons.<id>.
export type ReasonIcon = "target" | "layers" | "sparkles" | "life-buoy";

export const REASONS = [
  { id: "personal", icon: "target" },
  { id: "quality", icon: "layers" },
  { id: "modern", icon: "sparkles" },
  { id: "support", icon: "life-buoy" },
] as const satisfies readonly { id: string; icon: ReasonIcon }[];
