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
import { Card } from "@/shared/components/ui/card";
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
    <Card className="h-full">
      <div className="flex items-center gap-3">
        <span className="bg-elevated text-accent flex size-10 shrink-0 items-center justify-center rounded-lg">
          <Icon aria-hidden className="size-5" />
        </span>
        <h3 className="font-display text-foreground text-lg font-semibold">
          {title}
        </h3>
      </div>
      <p className="text-muted mt-3 text-sm">{text}</p>
      <TechnologyList items={items} label={title} className="mt-5" />
    </Card>
  );
}
