import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SERVICES } from "@/content/services";
import {
  CONTACT_CHANNELS,
  contactChannels,
  navItems,
  SITE,
} from "@/content/site";
import { HAS_PROJECTS } from "@/modules/home";
import { routing } from "@/i18n/routing";
import { PageMotion } from "@/shared/components/animations/page-motion";
import { JsonLd } from "@/shared/components/seo/json-ld";
import { getCurrentYear } from "@/shared/lib/current-year";
import {
  getSiteUrl,
  localizedPath,
  languageAlternates,
  OG_LOCALES,
  organizationJsonLd,
  websiteJsonLd,
} from "@/shared/lib/seo";
import { Footer } from "@/shared/components/layout/footer";
import { LanguageSwitcher } from "@/shared/components/layout/language-switcher";
import { Navbar } from "@/shared/components/layout/navbar";
import { SkipLink } from "@/shared/components/layout/skip-link";
import { ThemeToggle } from "@/shared/components/layout/theme-toggle";
import { ThemeProvider } from "@/shared/providers/theme-provider";
import { inter, jetbrainsMono } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Meta" });

  return {
    metadataBase: new URL(getSiteUrl()),
    title: { default: t("title"), template: t("titleTemplate") },
    description: t("description"),
    alternates: {
      canonical: localizedPath(locale),
      languages: languageAlternates(),
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title: t("title"),
      description: t("description"),
      url: localizedPath(locale),
      locale: OG_LOCALES[locale],
      alternateLocale: routing.locales
        .filter((other) => other !== locale)
        .map((other) => OG_LOCALES[other]),
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const common = await getTranslations("Common");
  const nav = await getTranslations("Nav");
  const footer = await getTranslations("Footer");
  const year = await getCurrentYear();
  const links = navItems(HAS_PROJECTS).map(({ id, href }) => ({
    id,
    href,
    label: nav(id),
  }));
  const mainLinks = links.filter((link) => link.id !== "contact");
  const meta = await getTranslations("Meta");
  const services = await getTranslations("Services.items");
  const channels = await getTranslations("Cta.channels");

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider>
          <ThemeProvider>
            <JsonLd data={organizationJsonLd(SITE.name, meta("description"))} />
            <JsonLd data={websiteJsonLd(SITE.name, locale)} />
            <PageMotion />
            <SkipLink href="#contenido" label={common("skipToContent")} />
            <Navbar
              brand={SITE.name}
              items={mainLinks}
              cta={{
                href: "/contact",
                label: nav("quote"),
                shortLabel: nav("quoteShort"),
              }}
              navLabel={common("mainNav")}
              menuLabel={common("menu")}
              actions={
                <>
                  <LanguageSwitcher />
                  <ThemeToggle />
                </>
              }
            />
            <main id="contenido" className="flex-1">
              {children}
            </main>
            <Footer
              brand={SITE.name}
              columns={[
                { title: footer("explore"), links: mainLinks },
                {
                  title: footer("services"),
                  links: SERVICES.map(({ slug }) => ({
                    href: `/services#${slug}`,
                    label: services(`${slug}.title`),
                  })),
                },
                {
                  title: footer("more"),
                  links: [
                    { href: "/contact", label: nav("contact") },
                    { href: "/privacy", label: footer("privacy") },
                    ...contactChannels(CONTACT_CHANNELS).map(
                      ({ id, href }) => ({
                        href,
                        label: channels(id),
                      }),
                    ),
                  ],
                },
              ]}
              subtitle={footer("subtitle")}
              description={footer("description")}
              location={footer("location")}
              rights={footer("rights", { year })}
            />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
