import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import { createTranslator } from "next-intl";
import en from "../../messages/en.json";
import es from "../../messages/es.json";
import { Container } from "@/shared/presentation/components/layout/container";
import { buttonStyles } from "@/shared/presentation/components/ui/button";
import { ThemeProvider } from "@/shared/presentation/providers/theme-provider";
import "./globals.css";

// 404 para URL sin idioma o desconocidas. Se sirve fuera de [locale], así que no conoce el idioma
// del visitante: muestra los dos con los textos de messages/ (nunca escritos a mano).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = { title: "404 · DevZeroEc" };

const LOCALES = [
  {
    locale: "es",
    t: createTranslator({ locale: "es", messages: es, namespace: "NotFound" }),
  },
  {
    locale: "en",
    t: createTranslator({ locale: "en", messages: en, namespace: "NotFound" }),
  },
] as const;

export default function GlobalNotFound() {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col justify-center">
        <ThemeProvider>
          <main>
            <Container className="grid gap-12 py-16 sm:grid-cols-2">
              {LOCALES.map(({ locale, t }) => (
                <section key={locale} lang={locale}>
                  <h1 className="font-display text-foreground text-3xl font-semibold tracking-tight">
                    {t("title")}
                  </h1>
                  <p className="text-muted mt-3">{t("text")}</p>
                  <Link
                    href={`/${locale}`}
                    className={buttonStyles({ className: "mt-6" })}
                  >
                    {t("back")}
                  </Link>
                </section>
              ))}
            </Container>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
