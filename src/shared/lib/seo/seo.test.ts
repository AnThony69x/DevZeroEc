// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { organizationJsonLd, websiteJsonLd } from "./json-ld";
import {
  absoluteUrl,
  getSiteUrl,
  languageAlternates,
  localizedPath,
} from "./seo";

afterEach(() => vi.unstubAllEnvs());

describe("seo", () => {
  it("quita la barra final de la URL del sitio", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://devzeroec.com/");
    expect(getSiteUrl()).toBe("https://devzeroec.com");
  });

  it("usa localhost si no hay variable", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    expect(getSiteUrl()).toBe("http://localhost:3000");
  });

  it("sin dominio propio usa la dirección que da Vercel", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "demo.vercel.app");
    expect(getSiteUrl()).toBe("https://demo.vercel.app");
  });

  it("construye rutas con idioma", () => {
    expect(localizedPath("es")).toBe("/es");
    expect(localizedPath("en", "/contact")).toBe("/en/contact");
  });

  it("hreflang: es, en y x-default apuntando al idioma por defecto", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://devzeroec.com");
    expect(languageAlternates()).toEqual({
      es: "https://devzeroec.com/es",
      en: "https://devzeroec.com/en",
      "x-default": "https://devzeroec.com/es",
    });
    expect(absoluteUrl("en", "/contact")).toBe(
      "https://devzeroec.com/en/contact",
    );
  });

  it("JSON-LD: organización y sitio con URL absoluta", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://devzeroec.com");
    expect(organizationJsonLd("DevZeroEc", "x")).toMatchObject({
      "@type": "Organization",
      url: "https://devzeroec.com",
    });
    expect(websiteJsonLd("DevZeroEc", "en")).toMatchObject({
      "@type": "WebSite",
      url: "https://devzeroec.com/en",
      inLanguage: "en",
    });
  });
});
