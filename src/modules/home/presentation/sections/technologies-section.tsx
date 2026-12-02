import { useTranslations } from "next-intl";
import { TECHNOLOGIES } from "@/content/technologies";
import { Section } from "@/shared/presentation/components/layout/section";
import { SectionHeading } from "@/shared/presentation/components/ui/section-heading";
import { TechnologyList } from "../components/technology-list";

export function TechnologiesSection() {
  const t = useTranslations("Technologies");

  return (
    <Section id="technologies">
      <SectionHeading
        id="technologies-title"
        title={t("title")}
        description={t("text")}
      />
      <div className="mt-10">
        <TechnologyList items={TECHNOLOGIES} label={t("listLabel")} />
      </div>
    </Section>
  );
}
