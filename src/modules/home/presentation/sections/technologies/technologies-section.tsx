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
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TECHNOLOGY_GROUPS.map(({ id, icon, items }, index) => (
          <Reveal
            as="li"
            key={id}
            delay={(index % 3) * 90}
            className="sm:last:col-span-2 lg:last:col-span-3"
          >
            <TechnologyGroup
              icon={icon}
              title={t(`groups.${id}.title`)}
              text={t(`groups.${id}.text`)}
              items={items}
            />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
