import { useTranslations } from "next-intl";
import { TECHNOLOGIES } from "@/modules/home/data";
import { Reveal } from "@/shared/components/animations/reveal";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { TechnologyList } from "./components";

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
      <Reveal className="mt-10" delay={120}>
        <TechnologyList items={TECHNOLOGIES} label={t("listLabel")} />
      </Reveal>
    </Section>
  );
}
