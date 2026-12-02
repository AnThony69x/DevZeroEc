import {
  MessagesSquare,
  Rocket,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { PRINCIPLES, type PrincipleIcon } from "@/modules/home/data";
import { Reveal } from "@/shared/components/animations/reveal";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";

const ICONS = {
  "shield-check": ShieldCheck,
  rocket: Rocket,
  "messages-square": MessagesSquare,
} satisfies Record<PrincipleIcon, LucideIcon>;

export function AboutSection() {
  const t = useTranslations("About");

  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <Reveal>
            <SectionHeading id="about-title" title={t("title")} />
            <p className="text-muted mt-4 max-w-xl text-lg">{t("text")}</p>
          </Reveal>
        </div>
        <ul className="grid gap-6">
          {PRINCIPLES.map(({ id, icon }, index) => {
            const Icon = ICONS[icon];
            return (
              <Reveal
                as="li"
                key={id}
                delay={index * 90}
                className="flex gap-4"
              >
                <span className="bg-elevated text-accent flex size-11 shrink-0 items-center justify-center rounded-lg">
                  <Icon aria-hidden className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-foreground font-semibold">
                    {t(`principles.${id}.title`)}
                  </h3>
                  <p className="text-muted mt-1">
                    {t(`principles.${id}.text`)}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
