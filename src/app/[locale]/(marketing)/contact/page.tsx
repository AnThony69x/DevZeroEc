import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { ContactForm } from "@/modules/contact";
import { SERVICE_SLUGS } from "@/modules/home";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { languageAlternates, localizedPath } from "@/shared/lib/seo";
import { sendContactMessage } from "./actions";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Contact" });
  const path = localizedPath(locale, "/contact");

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: { canonical: path, languages: languageAlternates("/contact") },
    openGraph: {
      title: t("metaTitle"),
      description: t("metaDescription"),
      url: path,
    },
  };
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
    <Section id="contact-form">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          as="h1"
          id="contact-form-title"
          title={t("title")}
          description={t("text")}
        />
        <div className="mt-10">
          <ContactForm
            action={sendContactMessage}
            locale={locale}
            services={SERVICE_SLUGS.map((slug) => ({
              value: slug,
              label: tServices(`items.${slug}.title`),
            }))}
          />
        </div>
      </div>
    </Section>
  );
}
