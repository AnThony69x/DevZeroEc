// @vitest-environment node
import { describe, expect, it } from "vitest";
import {
  GLYPHS,
  MAX_PARTICLES,
  SPAWN_DISTANCE,
  alpha,
  shouldSpawn,
  spawn,
  step,
} from "./code-particles-engine";

const seq = (...values: number[]) => {
  let i = 0;
  return () => values[i++ % values.length];
};

describe("spawn", () => {
  it("nace en el punto indicado, con un fragmento de la lista y subiendo", () => {
    const p = spawn(100, 50, seq(0.5, 0.5, 0.5, 0, 0));
    expect(p.x).toBe(100);
    expect(p.y).toBe(50);
    expect(GLYPHS).toContain(p.glyph);
    expect(p.vy).toBeLessThan(0);
    expect(p.age).toBe(0);
    expect(p.life).toBeGreaterThan(1);
  });

  it("con cualquier valor aleatorio devuelve un fragmento válido", () => {
    for (const r of [0, 0.5, 0.999999]) {
      expect(GLYPHS).toContain(spawn(0, 0, () => r).glyph);
    }
  });
});

describe("step", () => {
  const base = spawn(0, 100, seq(0.5));

  it("mueve la partícula y envejece", () => {
    const [moved] = step([base], 0.5);
    expect(moved.age).toBeCloseTo(0.5);
    expect(moved.y).toBeLessThan(base.y);
  });

  it("descarta las que cumplieron su vida y no muta las originales", () => {
    const before = { ...base };
    expect(step([base], base.life + 0.01)).toEqual([]);
    expect(base).toEqual(before);
  });
});

describe("alpha", () => {
  const p = { ...spawn(0, 0, seq(0.5)), life: 2 };

  it("aparece rápido, se mantiene y se desvanece al final", () => {
    expect(alpha({ ...p, age: 0 })).toBe(0);
    expect(alpha({ ...p, age: 0.3 })).toBeCloseTo(1); // 15 % de su vida
    expect(alpha({ ...p, age: 1 })).toBeGreaterThan(0.4);
    expect(alpha({ ...p, age: 1.99 })).toBeLessThan(0.05);
  });
});

describe("shouldSpawn", () => {
  it("suelta el primero siempre", () => {
    expect(shouldSpawn(null, 5, 5, 0)).toBe(true);
  });

  it("espera a que el cursor se mueva lo suficiente", () => {
    const last = { x: 0, y: 0 };
    expect(shouldSpawn(last, SPAWN_DISTANCE - 1, 0, 1)).toBe(false);
    expect(shouldSpawn(last, SPAWN_DISTANCE, 0, 1)).toBe(true);
  });

  it("no supera el máximo de partículas", () => {
    expect(shouldSpawn(null, 0, 0, MAX_PARTICLES)).toBe(false);
  });
});
