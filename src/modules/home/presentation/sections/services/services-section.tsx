import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { SERVICES, type ServiceSlug } from "@/content/services";
import { Link } from "@/i18n/navigation";
import { buttonStyles } from "@/shared/components/ui/button";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import {
  AiPreview,
  CloudPreview,
  CustomPreview,
  DesignPreview,
  MobilePreview,
  ServiceCard,
  WebPreview,
} from "./components";

export function ServicesSection() {
  const t = useTranslations("Services");
  const previews: Record<ServiceSlug, ReactNode> = {
    web: <WebPreview />,
    mobile: <MobilePreview />,
    custom: (
      <CustomPreview
        labels={[
          t("preview.sales"),
          t("preview.inventory"),
          t("preview.customers"),
        ]}
      />
    ),
    ai: <AiPreview />,
    cloud: (
      <CloudPreview
        labels={[t("preview.build"), t("preview.test"), t("preview.deploy")]}
      />
    ),
    design: <DesignPreview />,
  };

  return (
    <Section id="services">
      <div>
        <SectionHeading
          id="services-title"
          title={t("title")}
          description={t("text")}
        />
      </div>
      <ul
        data-motion="stagger"
        className="mt-12 grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {SERVICES.map(({ slug }, index) => (
          <li key={slug}>
            <Link
              href={`/services#${slug}`}
              aria-labelledby={`service-${slug}`}
              className="block h-full rounded-xl transition-transform duration-300 motion-safe:hover:-translate-y-1 motion-reduce:transition-none"
            >
              <ServiceCard
                titleId={`service-${slug}`}
                position={index + 1}
                preview={previews[slug]}
                tags={t(`items.${slug}.tags`)}
                title={t(`items.${slug}.title`)}
                summary={t(`items.${slug}.summary`)}
              />
            </Link>
          </li>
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
