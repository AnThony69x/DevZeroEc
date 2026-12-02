import type { LucideIcon } from "lucide-react";
import { SpotlightCard } from "@/shared/components/ui/spotlight-card";

interface ServiceCardProps {
  icon: LucideIcon;
  /** Posición en la lista (empieza en 1). */
  position: number;
  title: string;
  summary: string;
  /** Etiquetas cortas del servicio, ya unidas. */
  tags: string;
}

export function ServiceCard({
  icon: Icon,
  position,
  title,
  summary,
  tags,
}: ServiceCardProps) {
  return (
    <SpotlightCard className="hover:border-accent/50 h-full transition-colors">
      <div className="flex items-center justify-between">
        <span className="bg-elevated text-accent flex size-11 items-center justify-center rounded-lg">
          <Icon aria-hidden className="size-5" />
        </span>
        <span aria-hidden className="text-muted font-mono text-sm">
          {String(position).padStart(2, "0")}
        </span>
      </div>
      <h3 className="font-display text-foreground mt-4 text-lg font-semibold">
        {title}
      </h3>
      <p className="text-muted mt-2">{summary}</p>
      <p className="text-accent mt-4 font-mono text-xs">{tags}</p>
    </SpotlightCard>
  );
}
