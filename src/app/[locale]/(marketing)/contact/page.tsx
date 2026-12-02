import { PageMotion } from "@/shared/components/animations/page-motion";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SERVICES } from "@/content/services";
import { routing } from "@/i18n/routing";
import { ContactForm } from "@/modules/contact";
import { Container } from "@/shared/components/layout/container";
import { PageHeader } from "@/shared/components/layout/page-header";
import { pageMetadata } from "@/shared/lib/seo";
import { sendContactMessage } from "./actions";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Contact" });
  return pageMetadata({
    locale,
    path: "/contact",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function ContactPage({
  params,
}: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("Contact");
  const tServices = await getTranslations("Services");

  return (
    <>
      <PageHeader
        title={t("title")}
        description={t("text")}
        section="contact"
      />
      <Container className="py-16 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <ContactForm
            action={sendContactMessage}
            locale={locale}
            services={SERVICES.map(({ slug }) => ({
              value: slug,
              label: tServices(`items.${slug}.title`),
            }))}
          />
        </div>
      </Container>
      <PageMotion />
    </>
  );
}
