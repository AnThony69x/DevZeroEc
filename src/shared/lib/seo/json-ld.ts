import { absoluteUrl, getSiteUrl } from "./seo";

/** Datos estructurales de la organización. Sin logo ni redes mientras no existan (no se inventan). */
export function organizationJsonLd(name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    description,
    url: getSiteUrl(),
  };
}

export function websiteJsonLd(name: string, locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url: absoluteUrl(locale),
    inLanguage: locale,
  };
}
