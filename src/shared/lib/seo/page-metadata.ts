import type { Metadata } from "next";
import { languageAlternates, localizedPath, OG_LOCALES } from "./seo";

/**
 * Metadatos de una página interior. `openGraph` de una página reemplaza al del layout, así que se repiten
 * aquí el tipo, el idioma y la imagen por idioma.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: keyof typeof OG_LOCALES;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const url = localizedPath(locale, path);
  const image = { url: `/${locale}/opengraph-image`, width: 1200, height: 630 };

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      title,
      description,
      url,
      locale: OG_LOCALES[locale],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
