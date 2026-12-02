import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "@/shared/components/ui/spotlight-card";

interface ServiceCardProps {
  /** Miniatura animada del servicio. */
  preview: ReactNode;
  /** Posición en la lista (empieza en 1). */
  position: number;
  title: string;
  /** Id del título: nombra el enlace que envuelve la tarjeta. */
  titleId: string;
  summary: string;
  /** Etiquetas cortas del servicio, unidas con «·». */
  tags: string;
}

export function ServiceCard({
  preview,
  position,
  title,
  titleId,
  summary,
  tags,
}: ServiceCardProps) {
  return (
    <SpotlightCard className="hover:border-primary in-focus-visible:border-primary h-full transition-colors">
      <div className="flex h-full flex-col">
        <div className="relative">
          {preview}
          <span
            aria-hidden
            className="bg-surface border-border text-foreground absolute top-2 right-2 rounded-md border px-1.5 py-0.5 font-mono text-xs"
          >
            {String(position).padStart(2, "0")}
          </span>
        </div>
        <h3
          id={titleId}
          className="font-display text-foreground mt-4 flex items-center justify-between gap-3 text-lg font-semibold"
        >
          {title}
          <ArrowUpRight
            aria-hidden
            className="text-muted group-hover:text-primary in-focus-visible:text-primary size-5 shrink-0 transition-[color,translate] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 in-focus-visible:translate-x-0.5 in-focus-visible:-translate-y-0.5 motion-reduce:transition-none"
          />
        </h3>
        <p className="text-muted mt-1.5">{summary}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-3">
          {tags.split(" · ").map((tag) => (
            <li
              key={tag}
              className="border-border bg-elevated text-foreground rounded-full border px-2.5 py-0.5 font-mono text-xs"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </SpotlightCard>
  );
}
