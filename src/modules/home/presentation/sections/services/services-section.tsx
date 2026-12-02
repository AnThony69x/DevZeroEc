import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/content/services";
import { Link } from "@/i18n/navigation";
import { buttonStyles } from "@/shared/components/ui/button";
import { Reveal } from "@/shared/components/animations/reveal";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { ServiceCard } from "./components";

export function ServicesSection() {
  const t = useTranslations("Services");

  return (
    <Section id="services">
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
            <Link
              href={`/services#${slug}`}
              aria-labelledby={`service-${slug}`}
              className="block h-full rounded-xl transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none"
            >
              <ServiceCard
                titleId={`service-${slug}`}
                icon={icon}
                position={index + 1}
                tags={t(`items.${slug}.tags`)}
                title={t(`items.${slug}.title`)}
                summary={t(`items.${slug}.summary`)}
              />
            </Link>
          </Reveal>
        ))}
      </ul>
      <Link
        href="/services"
        className={buttonStyles({ variant: "outline", className: "mt-10" })}
      >
        {t("more")}
        <ArrowRight aria-hidden className="size-4" />
      </Link>
    </Section>
  );
}
