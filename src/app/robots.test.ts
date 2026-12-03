// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import robots from "./robots";

afterEach(() => vi.unstubAllEnvs());

describe("robots", () => {
  it("sin dominio propio pide no indexar", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    expect(robots().rules).toEqual({ userAgent: "*", disallow: "/" });
  });

  it("con dominio propio permite indexar y anuncia el sitemap", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com");
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: "https://example.com/sitemap.xml",
    });
  });
});
