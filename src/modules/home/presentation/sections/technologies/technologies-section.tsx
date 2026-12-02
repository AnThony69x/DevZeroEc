import { useTranslations } from "next-intl";
import { TECHNOLOGY_GROUPS } from "@/modules/home/data";
import { Reveal } from "@/shared/components/animations/reveal";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { TechnologyGroup } from "./components";

export function TechnologiesSection() {
  const t = useTranslations("Technologies");

  return (
    <Section id="technologies">
      <Reveal>
        <SectionHeading
          id="technologies-title"
          title={t("title")}
          description={t("text")}
        />
      </Reveal>
      <Reveal className="mt-12">
        <ul className="border-border bg-surface divide-border divide-y overflow-hidden rounded-2xl border">
          {TECHNOLOGY_GROUPS.map(({ id, icon, items }) => (
            <li key={id}>
              <TechnologyGroup
                icon={icon}
                title={t(`groups.${id}.title`)}
                text={t(`groups.${id}.text`)}
                items={items}
              />
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
