// @vitest-environment node
import { describe, expect, it } from "vitest";
import en from "../../messages/en.json";
import es from "../../messages/es.json";

// Límites de seo.md: título ≤ 60 y descripción ≤ 155 caracteres, en cada idioma.
describe.each([
  ["es", es],
  ["en", en],
])("Meta (%s)", (_locale, messages) => {
  it("título y descripción dentro de los límites", () => {
    expect(messages.Meta.title.length).toBeLessThanOrEqual(60);
    expect(messages.Meta.description.length).toBeLessThanOrEqual(155);
    expect(messages.Meta.description.length).toBeGreaterThan(50);
  });
});
