// @vitest-environment node
import { describe, expect, it } from "vitest";
import en from "../../../messages/en.json";
import es from "../../../messages/es.json";
import { CONTACT_CHANNELS, contactChannels, NAV_ITEMS } from "./site";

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

describe("canales de contacto", () => {
  it("los vacíos no se muestran", () => {
    for (const { href } of contactChannels(CONTACT_CHANNELS))
      expect(href).toBeTruthy();
    expect(contactChannels({ whatsapp: "", email: "", linkedin: "" })).toEqual(
      [],
    );
  });

  it("construye los enlaces de los que tienen valor", () => {
    expect(
      contactChannels({
        whatsapp: "593999999999",
        email: "a@b.co",
        linkedin: "",
      }),
    ).toEqual([
      { id: "whatsapp", href: "https://wa.me/593999999999" },
      { id: "email", href: "mailto:a@b.co" },
    ]);
  });
});
