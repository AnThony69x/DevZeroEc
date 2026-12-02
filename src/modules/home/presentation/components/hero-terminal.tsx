import type { CSSProperties } from "react";
import { TERMINAL_LINES, type TerminalLine } from "@/content/terminal";

// Debe coincidir con la duración por carácter de `.typed` en src/styles/animations.css.
const CHAR_MS = 45;
const START_MS = 700;

const LINE_STYLES = {
  command: "text-foreground",
  output: "text-muted",
  success: "text-accent",
} as const;

interface ScheduledLine extends TerminalLine {
  chars: number;
  delay: number;
}

/** Calcula cuándo empieza a escribirse cada línea y cuándo termina la última. */
function schedule(lines: readonly TerminalLine[]) {
  let t = START_MS;
  const scheduled: ScheduledLine[] = lines.map((line) => {
    const chars = line.text.length + (line.kind === "command" ? 2 : 0); // "$ "
    const delay = t;
    t += chars * CHAR_MS + (line.kind === "command" ? 450 : 200);
    return { ...line, chars, delay };
  });
  return { scheduled, end: t };
}

const { scheduled, end } = schedule(TERMINAL_LINES);

/**
 * Ilustración decorativa de una terminal que escribe sola, solo con CSS (sin JavaScript ni librerías).
 * El texto completo siempre está en el DOM; con movimiento reducido se muestra entero y quieto.
 */
export function HeroTerminal() {
  return (
    <div
      aria-hidden
      className="border-border bg-surface overflow-hidden rounded-xl border shadow-lg"
    >
      <div className="border-border bg-elevated flex items-center gap-2 border-b px-4 py-3">
        <span className="bg-muted/40 size-3 rounded-full" />
        <span className="bg-muted/40 size-3 rounded-full" />
        <span className="bg-muted/40 size-3 rounded-full" />
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-sm leading-7">
        {scheduled.map((line, index) => (
          <div key={index} className={LINE_STYLES[line.kind]}>
            <span
              className="typed"
              style={
                {
                  "--chars": line.chars,
                  "--delay": `${line.delay}ms`,
                } as CSSProperties
              }
            >
              {line.kind === "command" ? (
                <span className="text-accent select-none">$ </span>
              ) : null}
              {line.text}
            </span>
          </div>
        ))}
        <div>
          <span className="text-accent select-none">$ </span>
          <span
            className="caret-block"
            style={{ "--delay": `${end}ms` } as CSSProperties}
          />
        </div>
      </pre>
    </div>
  );
}
