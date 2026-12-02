import { PageMotion } from "@/shared/components/animations/page-motion";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import {
  AboutSection,
  CtaSection,
  ProcessSection,
  WhyUsSection,
} from "@/modules/home";
import { PageHeader } from "@/shared/components/layout/page-header";
import { pageMetadata } from "@/shared/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "AboutPage" });
  return pageMetadata({
    locale,
    path: "/about",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function AboutPage({
  params,
}: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("AboutPage");

  return (
    <>
      <PageHeader title={t("title")} description={t("text")} />
      <AboutSection />
      <WhyUsSection />
      <ProcessSection />
      <CtaSection />
      <PageMotion />
    </>
  );
}
