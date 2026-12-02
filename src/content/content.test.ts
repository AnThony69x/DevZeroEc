// @vitest-environment node
import { describe, expect, it } from "vitest";
import en from "../../messages/en.json";
import es from "../../messages/es.json";
import { PRINCIPLES } from "./about";
import { PROCESS_STEPS } from "./process";
import { PROJECTS } from "./projects";
import { SERVICES } from "./services";
import { NAV_ITEMS } from "./site";
import { TECHNOLOGIES } from "./technologies";
import { TERMINAL_LINES } from "./terminal";

const LOCALES = { es, en } as const;

/** Lee una clave anidada ("A.b.c") de un objeto de mensajes. */
function read(messages: unknown, path: string): unknown {
  return path
    .split(".")
    .reduce<unknown>(
      (node, key) => (node as Record<string, unknown> | undefined)?.[key],
      messages,
    );
}

describe("content ↔ messages", () => {
  const casos: [string, readonly string[]][] = [
    ...SERVICES.flatMap(({ slug }): [string, string[]][] => [
      [`Services.items.${slug}`, ["title", "summary"]],
    ]),
    ...PRINCIPLES.map(({ id }): [string, string[]] => [
      `About.principles.${id}`,
      ["title", "text"],
    ]),
    ...PROCESS_STEPS.map(({ id }): [string, string[]] => [
      `Process.steps.${id}`,
      ["title", "text"],
    ]),
    ...PROJECTS.map(({ slug }): [string, string[]] => [
      `Projects.items.${slug}`,
      ["title", "summary"],
    ]),
  ];

  for (const [base, fields] of casos) {
    for (const [locale, messages] of Object.entries(LOCALES)) {
      it(`${base} tiene ${fields.join(" y ")} en ${locale}`, () => {
        for (const field of fields) {
          const value = read(messages, `${base}.${field}`);
          expect(value, `${locale}: ${base}.${field}`).toEqual(
            expect.stringMatching(/\S/),
          );
        }
      });
    }
  }
});

describe("content", () => {
  it("los slugs e ids son únicos dentro de cada lista", () => {
    for (const ids of [
      SERVICES.map((s) => s.slug),
      PRINCIPLES.map((p) => p.id),
      PROCESS_STEPS.map((p) => p.id),
    ]) {
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("hay al menos un servicio, un paso y una tecnología", () => {
    expect(SERVICES.length).toBeGreaterThan(0);
    expect(PROCESS_STEPS.length).toBeGreaterThan(0);
    expect(TECHNOLOGIES.length).toBeGreaterThan(0);
    expect(TERMINAL_LINES.length).toBeGreaterThan(0);
  });

  it('"projects" solo está en la navegación si hay proyectos reales', () => {
    const inNav = NAV_ITEMS.some((item) => item.id === "projects");
    expect(inNav).toBe(PROJECTS.length > 0);
  });

  it("cada ancla de la navegación tiene su sección (o es una página)", () => {
    const anchors = NAV_ITEMS.filter((i) => i.href.startsWith("/#")).map((i) =>
      i.href.slice(2),
    );
    expect(anchors).toEqual(
      expect.arrayContaining(["about", "services", "technologies", "process"]),
    );
  });
});
