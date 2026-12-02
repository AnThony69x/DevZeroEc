import {
  Compass,
  Globe,
  PenTool,
  Plug,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon } from "@/content/services";
import { SpotlightCard } from "@/shared/presentation/components/ui/spotlight-card";

const ICONS = {
  globe: Globe,
  smartphone: Smartphone,
  wrench: Wrench,
  plug: Plug,
  "pen-tool": PenTool,
  compass: Compass,
} satisfies Record<ServiceIcon, LucideIcon>;

interface ServiceCardProps {
  icon: ServiceIcon;
  title: string;
  summary: string;
}

export function ServiceCard({ icon, title, summary }: ServiceCardProps) {
  const Icon = ICONS[icon];

  return (
    <SpotlightCard className="hover:border-accent/50 h-full transition-colors">
      <span className="bg-elevated text-accent flex size-11 items-center justify-center rounded-lg">
        <Icon aria-hidden className="size-5" />
      </span>
      <h3 className="font-display text-foreground mt-5 text-lg font-semibold">
        {title}
      </h3>
      <p className="text-muted mt-2">{summary}</p>
    </SpotlightCard>
  );
}
