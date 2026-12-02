// Lógica pura del efecto de fragmentos de código (sin DOM): se puede probar sin navegador.

export const GLYPHS = [
  "const",
  "=>",
  "{ }",
  "</>",
  "async",
  "return",
  "()",
  "[ ]",
  "&&",
  "await",
  "0x1f",
  "fn",
] as const;

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Tiempo vivido y tiempo total, en segundos. */
  age: number;
  life: number;
  glyph: string;
  size: number;
}

export const MAX_PARTICLES = 36;
/** Píxeles que debe moverse el cursor para soltar un nuevo fragmento. */
export const SPAWN_DISTANCE = 34;

export function spawn(
  x: number,
  y: number,
  random: () => number = Math.random,
): Particle {
  return {
    x,
    y,
    vx: (random() - 0.5) * 30,
    vy: -16 - random() * 26, // sube suavemente
    age: 0,
    life: 1.1 + random() * 0.9,
    glyph: GLYPHS[Math.floor(random() * GLYPHS.length)],
    size: 11 + Math.floor(random() * 4),
  };
}

/** Avanza `dt` segundos y descarta las partículas que cumplieron su vida. */
export function step(particles: Particle[], dt: number): Particle[] {
  return particles
    .map((p) => ({
      ...p,
      x: p.x + p.vx * dt,
      y: p.y + p.vy * dt,
      age: p.age + dt,
    }))
    .filter((p) => p.age < p.life);
}

/** Opacidad: aparece rápido y se desvanece al final de su vida. */
export function alpha(p: Particle): number {
  const t = p.age / p.life;
  return t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85;
}

/** ¿El cursor se movió lo bastante desde el último fragmento para soltar otro? */
export function shouldSpawn(
  last: { x: number; y: number } | null,
  x: number,
  y: number,
  count: number,
): boolean {
  if (count >= MAX_PARTICLES) return false;
  if (!last) return true;
  return Math.hypot(x - last.x, y - last.y) >= SPAWN_DISTANCE;
}
