import { useTranslations } from "next-intl";
import { SERVICES } from "@/content/services";
import { Section } from "@/shared/presentation/components/layout/section";
import { SectionHeading } from "@/shared/presentation/components/ui/section-heading";
import { ServiceCard } from "../components/service-card";

export function ServicesSection() {
  const t = useTranslations("Services");

  return (
    <Section id="services" className="bg-surface/40">
      <SectionHeading
        id="services-title"
        title={t("title")}
        description={t("text")}
      />
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map(({ slug, icon }) => (
          <li key={slug}>
            <ServiceCard
              icon={icon}
              title={t(`items.${slug}.title`)}
              summary={t(`items.${slug}.summary`)}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
