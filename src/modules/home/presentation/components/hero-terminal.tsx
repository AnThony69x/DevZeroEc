import { TERMINAL_LINES } from "@/content/terminal";
import { cn } from "@/shared/lib/utils";

const LINE_STYLES = {
  command: "text-foreground",
  output: "text-muted",
  success: "text-accent",
} as const;

/** Ilustración decorativa de una terminal. Estática hasta la fase 4 (animación de escritura). */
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
        {TERMINAL_LINES.map((line, index) => (
          <div key={index} className={cn(LINE_STYLES[line.kind])}>
            {line.kind === "command" ? (
              <span className="text-accent select-none">$ </span>
            ) : null}
            {line.text}
          </div>
        ))}
        <span className="text-accent select-none">$ </span>
        <span className="bg-accent inline-block h-4 w-2 translate-y-0.5" />
      </pre>
    </div>
  );
}
