export const INITIAL_STATE = { status: "idle" } as const;

// Tamaños máximos de los campos (misma regla que el dominio; aquí solo limitan lo que se puede teclear).
export const MAXLENGTH = {
  name: 100,
  email: 254,
  company: 100,
  message: 2000,
} as const;

export const CONTROL_CLASS =
  "field-control border-border bg-surface text-foreground placeholder:text-muted w-full rounded-md border px-3 py-2.5 text-base aria-[invalid=true]:border-danger";
