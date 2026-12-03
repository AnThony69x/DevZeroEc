import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/shared/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // Sin dominio propio (NEXT_PUBLIC_SITE_URL) el sitio está en pruebas: que no salga en buscadores.
  if (!process.env.NEXT_PUBLIC_SITE_URL) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
