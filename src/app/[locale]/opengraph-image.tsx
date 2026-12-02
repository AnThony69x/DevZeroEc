import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { SITE } from "@/content/site";
import { routing } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Una imagen no puede leer los tokens de CSS: se repiten aquí los del tema oscuro (src/styles/tokens.css).
const COLORS = {
  background: "#050505",
  foreground: "#ffffff",
  muted: "#a1a1aa",
  accent: "#39ff88",
} as const;

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const t = await getTranslations({ locale: lang, namespace: "Meta" });

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: COLORS.background,
        color: COLORS.foreground,
      }}
    >
      <div style={{ fontSize: 40, color: COLORS.accent, display: "flex" }}>
        {`> ${SITE.name}`}
      </div>
      <div style={{ fontSize: 88, fontWeight: 700, marginTop: 32 }}>
        {t("tagline")}
      </div>
      <div style={{ fontSize: 34, color: COLORS.muted, marginTop: 32 }}>
        {t("description")}
      </div>
    </div>,
    size,
  );
}
