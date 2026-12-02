import type { LucideIcon } from "lucide-react";
import { SpotlightCard } from "@/shared/components/ui/spotlight-card";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  summary: string;
}

export function ServiceCard({ icon: Icon, title, summary }: ServiceCardProps) {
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
