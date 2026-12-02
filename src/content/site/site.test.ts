// @vitest-environment node
import { describe, expect, it } from "vitest";
import en from "../../../messages/en.json";
import es from "../../../messages/es.json";
import { NAV_ITEMS } from "./site";

describe("content/site", () => {
  it("cada elemento de navegación tiene su texto en ambos idiomas", () => {
    for (const { id } of NAV_ITEMS) {
      expect(es.Nav, `es.Nav.${id}`).toHaveProperty(id);
      expect(en.Nav, `en.Nav.${id}`).toHaveProperty(id);
    }
  });

  it("los enlaces son únicos", () => {
    const hrefs = NAV_ITEMS.map((item) => item.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });
});
