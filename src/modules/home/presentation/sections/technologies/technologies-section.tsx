import { useTranslations } from "next-intl";
import { TECHNOLOGY_GROUPS } from "@/modules/home/data";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { TechnologyGroup } from "./components";

export function TechnologiesSection() {
  const t = useTranslations("Technologies");

  return (
    <Section id="technologies">
      <div>
        <SectionHeading
          id="technologies-title"
          title={t("title")}
          description={t("text")}
        />
      </div>
      <div className="mt-12">
        <ul
          data-motion="stagger"
          className="border-border bg-surface divide-border divide-y overflow-hidden rounded-2xl border"
        >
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
      </div>
    </Section>
  );
}
