// Pasos del proceso, en orden. Texto: messages/*.json → Process.steps.<id>.

export const PROCESS_STEPS = [
  { id: "discover" },
  { id: "design" },
  { id: "build" },
  { id: "test" },
  { id: "launch" },
  { id: "evolve" },
] as const satisfies readonly { id: string }[];

export type ProcessStepId = (typeof PROCESS_STEPS)[number]["id"];
