import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Container } from "@/shared/presentation/components/layout/container";

// Marcador provisional: las secciones de la landing llegan en la fase 3.
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("Home");

  return (
    <Container className="py-24">
      <h1 className="font-display text-foreground text-4xl font-semibold tracking-tight sm:text-5xl">
        {t("title")}
      </h1>
      <p className="text-muted mt-4 max-w-xl text-lg">{t("text")}</p>
    </Container>
  );
}
