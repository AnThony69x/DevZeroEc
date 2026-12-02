import {
  BrainCircuit,
  Cloud,
  Database,
  Hammer,
  Monitor,
  Server,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import type { TechnologyIcon } from "@/modules/home/data";
import { cx } from "@/shared/lib/cx";
import { TechnologyList } from "../technology-list";

const ICONS = {
  monitor: Monitor,
  server: Server,
  database: Database,
  smartphone: Smartphone,
  cloud: Cloud,
  "brain-circuit": BrainCircuit,
  hammer: Hammer,
} satisfies Record<TechnologyIcon, LucideIcon>;

interface TechnologyGroupProps {
  /** Identifica el título que da nombre a la tarjeta. */
  id: string;
  icon: TechnologyIcon;
  title: string;
  text: string;
  items: readonly string[];
  featured?: boolean;
}

/** Tarjeta de una categoría del stack: icono, título, descripción y sus tecnologías. */
export function TechnologyGroup({
  id,
  icon,
  title,
  text,
  items,
  featured,
}: TechnologyGroupProps) {
  const Icon = ICONS[icon];
  const titleId = `technology-${id}`;

  return (
    <article
      tabIndex={0}
      aria-labelledby={titleId}
      className={cx(
        "border-border bg-surface hover:border-primary focus-visible:border-primary flex h-full flex-col gap-5 rounded-2xl border p-5 transition-[translate,border-color,box-shadow] duration-300 hover:shadow-[0_12px_40px_var(--glow)] focus-visible:shadow-[0_12px_40px_var(--glow)] motion-safe:hover:-translate-y-1 motion-safe:focus-visible:-translate-y-1 motion-reduce:transition-none sm:p-6",
        featured &&
          "bg-[radial-gradient(120%_100%_at_100%_0%,var(--glow),transparent_60%)]",
      )}
    >
      <span
        data-motion="draw"
        className="bg-elevated text-primary flex size-10 shrink-0 items-center justify-center rounded-lg"
      >
        <Icon aria-hidden className="size-5" />
      </span>
      <div>
        <h3
          id={titleId}
          className={cx(
            "font-display text-foreground font-semibold",
            featured && "text-xl",
          )}
        >
          {title}
        </h3>
        <p className="text-muted mt-1 text-sm">{text}</p>
      </div>
      <TechnologyList items={items} label={title} logos className="mt-auto" />
    </article>
  );
}
