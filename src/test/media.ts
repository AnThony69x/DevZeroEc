import { vi } from "vitest";

type MediaState = { fine?: boolean; reduced?: boolean };

/** Controla `window.matchMedia` en una prueba: puntero preciso y/o movimiento reducido. */
export function mockMedia({ fine = false, reduced = false }: MediaState = {}) {
  window.matchMedia = vi.fn((query: string) => ({
    matches: query.includes("prefers-reduced-motion")
      ? reduced
      : query.includes("pointer: fine")
        ? fine
        : false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}
