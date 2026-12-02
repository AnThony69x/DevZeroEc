// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("./animations.css", import.meta.url), "utf8");
const MARKER = "@media (prefers-reduced-motion: reduce)";
// Sin comentarios: los textos de los comentarios no deben confundirse con selectores.
const clean = css.replace(/\/\*[\s\S]*?\*\//g, "");
/** Devuelve el bloque `@media …{ … }` con sus llaves exactas, y el resto del CSS sin él. */
function splitMediaBlock(source: string, marker: string) {
  const start = source.indexOf(marker);
  if (start === -1) return { block: "", rest: source };
  let depth = 0;
  let end = source.indexOf("{", start);
  for (let i = end; i < source.length; i++) {
    if (source[i] === "{") depth++;
    if (source[i] === "}" && --depth === 0) {
      end = i + 1;
      break;
    }
  }
  return {
    block: source.slice(start, end),
    rest: source.slice(0, start) + source.slice(end),
  };
}

const { block: reduced, rest: animated } = splitMediaBlock(clean, MARKER);

/** Selectores base (sin pseudoelementos ni prefijos de tema) cuyas reglas animan o hacen transiciones. */
function animatedSelectors(source: string) {
  const found = new Set<string>();
  for (const [, selectors, body] of source.matchAll(/([^{}@]+)\{([^{}]*)\}/g)) {
    if (!/\banimation\s*:|\btransition\s*:/.test(body)) continue;
    for (const raw of selectors.split(",")) {
      const sel = raw.replace(/\/\*[\s\S]*?\*\//g, "").trim();
      if (!sel || /^(from|to|\d+%)$/.test(sel)) continue;
      found.add(sel.replace(/::?[\w-]+$/, "").replace(/^\.dark\s+/, ""));
    }
  }
  return [...found];
}

describe("animations.css", () => {
  it("tiene un bloque de movimiento reducido", () => {
    expect(clean).toContain(MARKER);
    expect(reduced.length).toBeGreaterThan(50);
  });

  it("cada selector que anima o hace transiciones se desactiva con movimiento reducido", () => {
    const selectors = animatedSelectors(animated);
    expect(selectors.length).toBeGreaterThan(3); // .typed, .hero-glow, .btn-shimmer, .caret-block, [data-reveal]…
    for (const selector of selectors) {
      expect(
        reduced,
        `«${selector}» no está en el bloque de movimiento reducido`,
      ).toContain(selector);
    }
  });

  it("el revelado es visible por defecto: solo se oculta con data-reveal=hidden", () => {
    expect(css).toMatch(/\[data-reveal="hidden"\]\s*\{[^}]*opacity:\s*0/);
    expect(css).not.toMatch(/\[data-reveal\]\s*\{[^}]*opacity:\s*0/);
  });
});
