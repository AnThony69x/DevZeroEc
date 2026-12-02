// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("./tokens.css", import.meta.url), "utf8");

/** Lee las variables `--nombre: #hex` de un bloque (`:root` = claro, `.dark` = oscuro). */
function readTheme(selector: string): Record<string, string> {
  const block = new RegExp(`${selector}\\s*\\{([^}]*)\\}`).exec(css)?.[1] ?? "";
  return Object.fromEntries(
    [...block.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6,8})\s*;/g)].map((m) => [
      m[1],
      m[2],
    ]),
  );
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// WCAG 2.2 AA: 4.5:1 para texto normal. `border` es decorativo y queda fuera.
const PAIRS: [fg: string, bg: string][] = [
  ["foreground", "background"],
  ["foreground", "surface"],
  ["foreground", "elevated"],
  ["muted", "background"],
  ["muted", "surface"],
  ["muted", "elevated"],
  ["primary", "background"],
  ["primary", "surface"],
  ["primary", "elevated"],
  ["on-primary", "primary"],
  ["on-primary", "primary-hover"],
  ["danger", "background"],
  ["danger", "surface"],
  ["panel-foreground", "panel"],
  ["panel-muted", "panel"],
  ["panel-primary", "panel"],
  ["panel-on-primary", "panel-primary"],
];

const THEMES = { claro: readTheme(":root"), oscuro: readTheme("\\.dark") };

describe("tokens de color", () => {
  it("el tema claro y el oscuro definen exactamente los mismos tokens", () => {
    expect(Object.keys(THEMES.claro).sort()).toEqual(
      Object.keys(THEMES.oscuro).sort(),
    );
    expect(Object.keys(THEMES.claro).length).toBeGreaterThan(0);
  });

  for (const [theme, colors] of Object.entries(THEMES)) {
    describe(`tema ${theme}`, () => {
      for (const [fg, bg] of PAIRS) {
        it(`${fg} sobre ${bg} cumple AA (≥ 4.5:1)`, () => {
          expect(contrast(colors[fg], colors[bg])).toBeGreaterThanOrEqual(4.5);
        });
      }
    });
  }
});
