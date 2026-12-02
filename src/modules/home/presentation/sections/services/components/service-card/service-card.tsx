import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { SpotlightCard } from "@/shared/components/ui/spotlight-card";

interface ServiceCardProps {
  icon: LucideIcon;
  /** Posición en la lista (empieza en 1). */
  position: number;
  title: string;
  /** Id del título: nombra el enlace que envuelve la tarjeta. */
  titleId: string;
  summary: string;
  /** Etiquetas cortas del servicio, ya unidas. */
  tags: string;
}

export function ServiceCard({
  icon: Icon,
  position,
  title,
  titleId,
  summary,
  tags,
}: ServiceCardProps) {
  return (
    <SpotlightCard className="hover:border-primary/50 h-full transition-colors">
      <div className="flex items-center justify-between">
        <span
          data-motion="draw"
          className="bg-elevated text-primary flex size-11 items-center justify-center rounded-lg"
        >
          <Icon aria-hidden className="size-5" />
        </span>
        <span aria-hidden className="text-muted font-mono text-sm">
          {String(position).padStart(2, "0")}
        </span>
      </div>
      <h3
        id={titleId}
        className="font-display text-foreground mt-6 flex items-center justify-between gap-3 text-lg font-semibold"
      >
        {title}
        <ArrowUpRight
          aria-hidden
          className="text-muted group-hover:text-primary size-5 shrink-0 transition-[color,translate] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
        />
      </h3>
      <p className="text-muted mt-2">{summary}</p>
      <p className="text-primary mt-4 font-mono text-xs">{tags}</p>
    </SpotlightCard>
  );
}
