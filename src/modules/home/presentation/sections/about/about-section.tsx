import { Compass, Eye, Target, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { PRINCIPLES, type PrincipleIcon } from "@/modules/home/data";
import { Section } from "@/shared/components/layout/section";
import { Card } from "@/shared/components/ui/card";
import { SectionHeading } from "@/shared/components/ui/section-heading";

const ICONS = {
  target: Target,
  eye: Eye,
  compass: Compass,
} satisfies Record<PrincipleIcon, LucideIcon>;

export function AboutSection() {
  const t = useTranslations("About");

  return (
    <Section id="about">
      <div>
        <SectionHeading
          id="about-title"
          title={t("title")}
          description={t("text")}
          className="max-w-3xl"
        />
      </div>
      <ul data-motion="stagger" className="mt-12 grid gap-6 md:grid-cols-3">
        {PRINCIPLES.map(({ id, icon }) => {
          const Icon = ICONS[icon];
          return (
            <li key={id}>
              <Card className="h-full">
                <span
                  data-motion="draw"
                  className="bg-elevated text-primary flex size-11 items-center justify-center rounded-lg"
                >
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="font-display text-foreground mt-6 font-semibold">
                  {t(`principles.${id}.title`)}
                </h3>
                <p className="text-muted mt-2">{t(`principles.${id}.text`)}</p>
              </Card>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
