import { useTranslations } from "next-intl";
import { TECHNOLOGIES } from "@/modules/home/data";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { TechnologyList } from "./components";

export function TechnologiesSection() {
  const t = useTranslations("Technologies");

  return (
    <Section id="technologies" className="py-14 sm:py-16">
      <div className="text-center">
        <SectionHeading
          id="technologies-title"
          title={t("title")}
          className="mx-auto"
        />
      </div>
      <TechnologyList
        items={TECHNOLOGIES}
        label={t("title")}
        logos
        className="mt-8 justify-center"
      />
    </Section>
  );
}
