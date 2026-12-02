import { Check, Rocket, Server } from "lucide-react";
import type { ReactNode } from "react";
import type { ProcessStepId } from "@/modules/home/data";

const bar = "block h-1.5 rounded-full";

// Dibujos decorativos sin texto ni cifras: solo sugieren qué se hace en cada paso.
const VISUALS: Record<ProcessStepId, ReactNode> = {
  // Notas
  discover: (
    <div className="flex h-full items-center justify-center gap-3">
      {[
        "-rotate-6 bg-primary/20",
        "rotate-3 bg-accent/30",
        "-rotate-2 bg-primary/10",
      ].map((look) => (
        <span
          key={look}
          className={`flex size-14 flex-col gap-1.5 rounded-md p-2 ${look}`}
        >
          <span className={`${bar} bg-foreground/50 w-full`} />
          <span className={`${bar} bg-foreground/30 w-3/4`} />
          <span className={`${bar} bg-foreground/30 w-1/2`} />
        </span>
      ))}
    </div>
  ),
  // Wireframe
  design: (
    <div className="grid h-full grid-cols-4 grid-rows-3 gap-1.5">
      <span className="border-primary col-span-4 rounded border border-dashed" />
      <span className="border-primary row-span-2 rounded border border-dashed" />
      <span className="bg-primary/15 border-primary col-span-3 rounded border border-dashed" />
      <span className="border-primary rounded border border-dashed" />
      <span className="border-primary rounded border border-dashed" />
      <span className="bg-accent/30 border-primary rounded border border-dashed" />
    </div>
  ),
  // Código
  build: (
    <div className="flex h-full flex-col justify-center gap-2">
      <span className={`${bar} bg-primary w-2/5`} />
      <span className={`${bar} bg-foreground/30 ml-4 w-3/5`} />
      <span className={`${bar} bg-accent ml-8 w-1/3`} />
      <span className={`${bar} bg-foreground/30 ml-8 w-1/2`} />
      <span className={`${bar} bg-primary ml-4 w-1/4`} />
    </div>
  ),
  // Lista de comprobación
  test: (
    <div className="flex h-full flex-col justify-center gap-2.5">
      {["w-3/4", "w-1/2", "w-2/3"].map((width) => (
        <span key={width} className="flex items-center gap-2">
          <span className="bg-primary text-on-primary flex size-4 items-center justify-center rounded">
            <Check className="size-3" strokeWidth={3} />
          </span>
          <span className={`${bar} bg-foreground/30 ${width}`} />
        </span>
      ))}
    </div>
  ),
  // Despliegue
  launch: (
    <div className="flex h-full items-center gap-3">
      <Server className="text-primary size-9 shrink-0" />
      <span className="bg-primary/20 h-2 flex-1 overflow-hidden rounded-full">
        <span className="bg-primary block h-full w-4/5 rounded-full" />
      </span>
      <span className="bg-primary text-on-primary flex size-11 shrink-0 items-center justify-center rounded-full">
        <Rocket className="size-5" />
      </span>
    </div>
  ),
  // Gráfico
  evolve: (
    <div className="flex h-full items-end gap-2">
      {["h-1/4", "h-2/5", "h-1/3", "h-3/5", "h-1/2", "h-3/4", "h-full"].map(
        (height, index) => (
          <span
            key={height}
            className={`flex-1 rounded-t ${height} ${index === 6 ? "bg-accent" : "bg-primary/40"}`}
          />
        ),
      )}
    </div>
  ),
};

export function StepVisual({ step }: { step: ProcessStepId }) {
  return (
    <div
      aria-hidden
      data-visual={step}
      className="border-border bg-background mt-4 h-24 rounded-lg border p-3"
    >
      {VISUALS[step]}
    </div>
  );
}
