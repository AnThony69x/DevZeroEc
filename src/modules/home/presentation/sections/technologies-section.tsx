import { useTranslations } from "next-intl";
import { TECHNOLOGIES } from "@/content/technologies";
import { Reveal } from "@/shared/presentation/components/animations/reveal";
import { Section } from "@/shared/presentation/components/layout/section";
import { SectionHeading } from "@/shared/presentation/components/ui/section-heading";
import { TechnologyList } from "../components/technology-list";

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
