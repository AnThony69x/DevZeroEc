import { useTranslations } from "next-intl";
import { SERVICES } from "@/content/services";
import { Reveal } from "@/shared/presentation/components/animations/reveal";
import { Section } from "@/shared/presentation/components/layout/section";
import { SectionHeading } from "@/shared/presentation/components/ui/section-heading";
import { ServiceCard } from "../components/service-card";

export function ServicesSection() {
  const t = useTranslations("Services");

  return (
    <Section id="services" className="bg-surface/40">
      <Reveal>
        <SectionHeading
          id="services-title"
          title={t("title")}
          description={t("text")}
        />
      </Reveal>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map(({ slug, icon }, index) => (
          <Reveal as="li" key={slug} delay={(index % 3) * 90}>
            <ServiceCard
              icon={icon}
              title={t(`items.${slug}.title`)}
              summary={t(`items.${slug}.summary`)}
            />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
