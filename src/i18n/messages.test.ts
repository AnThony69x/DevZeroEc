// @vitest-environment node
import { describe, expect, it } from "vitest";
import en from "../../messages/en.json";
import es from "../../messages/es.json";
import { routing } from "./routing";

const MESSAGES: Record<string, unknown> = { es, en };

/** Aplana `{ A: { b: "x" } }` en `{ "A.b": "x" }`. */
function flatten(node: unknown, prefix = ""): Record<string, string> {
  if (typeof node === "string") return { [prefix]: node };
  return Object.entries(node as Record<string, unknown>).reduce(
    (acc, [key, value]) => ({
      ...acc,
      ...flatten(value, prefix ? `${prefix}.${key}` : key),
    }),
    {},
  );
}

const flat = { es: flatten(es), en: flatten(en) };
const placeholders = (text: string) =>
  [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe("messages es / en", () => {
  it("tienen exactamente las mismas claves", () => {
    expect(Object.keys(flat.en).sort()).toEqual(Object.keys(flat.es).sort());
  });

  it("no tienen cadenas vacías", () => {
    for (const [locale, entries] of Object.entries(flat)) {
      const empty = Object.entries(entries).filter(([, v]) => v.trim() === "");
      expect(empty, `claves vacías en ${locale}`).toEqual([]);
    }
  });

  it("usan los mismos marcadores {x} en cada clave", () => {
    for (const [key, text] of Object.entries(flat.es)) {
      expect(placeholders(flat.en[key] ?? ""), key).toEqual(placeholders(text));
    }
  });

  it("hay un archivo de mensajes por cada idioma soportado", () => {
    for (const locale of routing.locales) {
      expect(MESSAGES[locale], locale).toBeDefined();
    }
  });

  it("Common.language nombra a cada idioma soportado", () => {
    for (const locale of routing.locales) {
      expect(flat.es[`Common.language.${locale}`], locale).toBeTruthy();
    }
  });
});
