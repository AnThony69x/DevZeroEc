import { useTranslations } from "next-intl";
import { TECHNOLOGY_GROUPS } from "@/modules/home/data";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { cx } from "@/shared/lib/cx";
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
        {/* 4 columnas: las destacadas ocupan 2 y la última, la fila entera. */}
        <ul
          data-motion="stagger"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {TECHNOLOGY_GROUPS.map((group) => {
            const featured = "featured" in group;
            return (
              <li
                key={group.id}
                className={cx(
                  featured && "sm:col-span-2",
                  group.id === "tools" && "sm:col-span-2 lg:col-span-4",
                )}
              >
                <TechnologyGroup
                  id={group.id}
                  icon={group.icon}
                  title={t(`groups.${group.id}.title`)}
                  text={t(`groups.${group.id}.text`)}
                  items={group.items}
                  featured={featured}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
