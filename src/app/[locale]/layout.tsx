import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { NAV_ITEMS, SITE } from "@/content/site";
import { routing } from "@/i18n/routing";
import { getCurrentYear } from "@/shared/lib/current-year";
import { Footer } from "@/shared/presentation/components/layout/footer";
import { LanguageSwitcher } from "@/shared/presentation/components/layout/language-switcher";
import { Navbar } from "@/shared/presentation/components/layout/navbar";
import { SkipLink } from "@/shared/presentation/components/layout/skip-link";
import { ThemeToggle } from "@/shared/presentation/components/layout/theme-toggle";
import { ThemeProvider } from "@/shared/presentation/providers/theme-provider";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
});
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "latin-ext"],
});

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
    title: { default: t("title"), template: t("titleTemplate") },
    description: t("description"),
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

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider>
          <ThemeProvider>
            <SkipLink href="#contenido" label={common("skipToContent")} />
            <Navbar
              brand={SITE.name}
              items={NAV_ITEMS.map(({ id, href }) => ({
                href,
                label: nav(id),
              }))}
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
              subtitle={footer("subtitle")}
              rights={footer("rights", { year })}
            />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
