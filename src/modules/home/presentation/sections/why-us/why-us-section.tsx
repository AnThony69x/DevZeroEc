import {
  Layers,
  LifeBuoy,
  Sparkles,
  Target,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { REASONS, type ReasonIcon } from "@/modules/home/data";
import { Reveal } from "@/shared/components/animations/reveal";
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
      <Reveal>
        <SectionHeading
          id="why-us-title"
          title={t("title")}
          description={t("text")}
        />
      </Reveal>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {REASONS.map(({ id, icon }, index) => {
          const Icon = ICONS[icon];
          return (
            <Reveal as="li" key={id} delay={index * 90}>
              <Card className="h-full">
                <Icon aria-hidden className="text-accent size-6" />
                <h3 className="font-display text-foreground mt-4 text-lg font-semibold">
                  {t(`reasons.${id}.title`)}
                </h3>
                <p className="text-muted mt-2 text-sm">
                  {t(`reasons.${id}.text`)}
                </p>
              </Card>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
