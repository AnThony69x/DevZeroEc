import { PageMotion } from "@/shared/components/animations/page-motion";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { CtaSection } from "@/modules/home";
import { ServiceDetailList } from "@/modules/services";
import { PageHeader } from "@/shared/components/layout/page-header";
import { pageMetadata } from "@/shared/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "ServicesPage" });
  return pageMetadata({
    locale,
    path: "/services",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function ServicesPage({
  params,
}: PageProps<"/[locale]/services">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("ServicesPage");

  return (
    <>
      <PageHeader
        title={t("title")}
        description={t("text")}
        section="services"
      />
      <ServiceDetailList />
      <CtaSection />
      <PageMotion />
    </>
  );
}
