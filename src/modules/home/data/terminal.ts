// Líneas de la ilustración de terminal del Hero. Es decoración (aria-hidden), no contenido traducible.
// En la fase 4 se animan como si se escribieran solas.

export interface TerminalLine {
  kind: "command" | "output" | "success";
  text: string;
}

export const TERMINAL_LINES: readonly TerminalLine[] = [
  { kind: "command", text: "devzeroec new product" },
  { kind: "output", text: "analyzing requirements…" },
  { kind: "output", text: "designing architecture…" },
  { kind: "command", text: "pnpm build" },
  { kind: "success", text: "✓ shipped to production" },
];
