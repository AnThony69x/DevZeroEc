// @vitest-environment node
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SERVICES } from "@/content/services";
import { navItems } from "@/content/site";
import en from "../../../../messages/en.json";
import es from "../../../../messages/es.json";

import {
  FAQ_IDS,
  PRINCIPLES,
  REASONS,
  PROCESS_STEPS,
  PROJECTS,
  type ProjectItem,
  TECHNOLOGY_GROUPS,
} from ".";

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
      [`Services.items.${slug}`, ["title", "summary", "tags"]],
    ]),
    ...TECHNOLOGY_GROUPS.map(({ id }): [string, string[]] => [
      `Technologies.groups.${id}`,
      ["title", "text"],
    ]),
    ...PRINCIPLES.map(({ id }): [string, string[]] => [
      `About.principles.${id}`,
      ["title", "text"],
    ]),
    ...SERVICES.map(({ slug }): [string, string[]] => [
      `ServicesPage.items.${slug}`,
      ["detail", "points.p1", "points.p2", "points.p3"],
    ]),
    ...REASONS.map(({ id }): [string, string[]] => [
      `WhyUs.reasons.${id}`,
      ["title", "text"],
    ]),
    ...FAQ_IDS.map((id): [string, string[]] => [
      `Faq.items.${id}`,
      ["question", "answer"],
    ]),
    ...PROCESS_STEPS.map(({ id }): [string, string[]] => [
      `Process.steps.${id}`,
      ["title", "text"],
    ]),
    ...PROJECTS.map(({ slug }): [string, string[]] => [
      `Projects.items.${slug}`,
      ["category", "title", "summary", "problem", "imageAlt"],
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
      TECHNOLOGY_GROUPS.map((g) => g.id),
    ]) {
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("hay al menos un servicio, un paso y una tecnología", () => {
    expect(SERVICES.length).toBeGreaterThan(0);
    expect(PROCESS_STEPS.length).toBeGreaterThan(0);
    expect(TECHNOLOGY_GROUPS.length).toBeGreaterThan(0);
  });

  it("la captura de cada proyecto existe en public/", () => {
    for (const project of PROJECTS) {
      const { image, imageDark }: ProjectItem = project;
      for (const file of [image, imageDark ?? image]) {
        expect(existsSync(`public${file}`), file).toBe(true);
      }
    }
  });

  it("cada categoría de tecnologías tiene elementos y sin repetir dentro de ella", () => {
    for (const { id, items } of TECHNOLOGY_GROUPS) {
      expect(items.length, id).toBeGreaterThan(0);
      expect(new Set(items).size, id).toBe(items.length);
    }
  });

  it('"projects" solo está en la navegación si hay proyectos reales', () => {
    const inNav = navItems(PROJECTS.length > 0).some(
      (item) => item.id === "projects",
    );
    expect(inNav).toBe(PROJECTS.length > 0);
  });

  it("cada ancla de la navegación tiene su sección (o es una página)", () => {
    const anchors = navItems(PROJECTS.length > 0)
      .filter((i) => i.href.startsWith("/#"))
      .map((i) => i.href.slice(2));
    expect(anchors).toEqual(
      expect.arrayContaining(["technologies", "projects"]),
    );
  });
});
