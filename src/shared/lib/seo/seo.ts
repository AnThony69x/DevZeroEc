import { routing } from "@/i18n/routing";

const FALLBACK_URL = "http://localhost:3000";

/**
 * URL pública del sitio, sin barra final: NEXT_PUBLIC_SITE_URL (el dominio propio) o, sin dominio
 * todavía, la dirección *.vercel.app que Vercel entrega al servidor (docs/04-desarrollo/setup.md).
 */
export function getSiteUrl(): string {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercel ? `https://${vercel}` : FALLBACK_URL)
  ).replace(/\/+$/, "");
}

/** Ruta con idioma: ("es", "/") → "/es"; ("en", "/contact") → "/en/contact". */
export function localizedPath(locale: string, path = "/"): string {
  return `/${locale}${path === "/" ? "" : path}`;
}

/** URL absoluta de una ruta con idioma. */
export function absoluteUrl(locale: string, path = "/"): string {
  return `${getSiteUrl()}${localizedPath(locale, path)}`;
}

/** Idiomas alternativos de una página para `hreflang`: es, en y x-default (el idioma por defecto). */
export function languageAlternates(path = "/"): Record<string, string> {
  return {
    ...Object.fromEntries(
      routing.locales.map((locale) => [locale, absoluteUrl(locale, path)]),
    ),
    "x-default": absoluteUrl(routing.defaultLocale, path),
  };
}

/** Código de Open Graph (`og:locale`) de cada idioma. */
export const OG_LOCALES = { es: "es_EC", en: "en_US" } as const;
