import {
  Layers,
  LifeBuoy,
  Sparkles,
  Target,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { REASONS, type ReasonIcon } from "@/modules/home/data";
import { Section } from "@/shared/components/layout/section";
import { Card } from "@/shared/components/ui/card";
import { SectionHeading } from "@/shared/components/ui/section-heading";

const ICONS = {
  target: Target,
  layers: Layers,
  sparkles: Sparkles,
  "life-buoy": LifeBuoy,
} satisfies Record<ReasonIcon, LucideIcon>;

export function WhyUsSection() {
  const t = useTranslations("WhyUs");

  return (
    <Section id="why-us">
      <div>
        <SectionHeading
          id="why-us-title"
          title={t("title")}
          description={t("text")}
        />
      </div>
      <ul
        data-motion="stagger"
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {REASONS.map(({ id, icon }) => {
          const Icon = ICONS[icon];
          return (
            <li key={id}>
              <Card className="h-full">
                <span data-motion="draw" className="text-primary block w-fit">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h3 className="font-display text-foreground mt-4 text-lg font-semibold">
                  {t(`reasons.${id}.title`)}
                </h3>
                <p className="text-muted mt-2 text-sm">
                  {t(`reasons.${id}.text`)}
                </p>
              </Card>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
