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
  icon: TechnologyIcon;
  title: string;
  text: string;
  items: readonly string[];
}

/** Una categoría del stack: icono, título, descripción y sus tecnologías. */
export function TechnologyGroup({
  icon,
  title,
  text,
  items,
}: TechnologyGroupProps) {
  const Icon = ICONS[icon];

  return (
    <div className="grid items-center gap-4 p-5 sm:p-6 md:grid-cols-[20rem_1fr]">
      <div className="flex items-start gap-4">
        <span
          data-motion="draw"
          className="bg-elevated text-primary flex size-10 shrink-0 items-center justify-center rounded-lg"
        >
          <Icon aria-hidden className="size-5" />
        </span>
        <div>
          <h3 className="font-display text-foreground font-semibold">
            {title}
          </h3>
          <p className="text-muted mt-1 text-sm">{text}</p>
        </div>
      </div>
      <TechnologyList items={items} label={title} className="md:justify-end" />
    </div>
  );
}
