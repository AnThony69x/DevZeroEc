import { useSyncExternalStore } from "react";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const queries = [FINE_POINTER, REDUCED_MOTION].map((q) =>
    window.matchMedia(q),
  );
  queries.forEach((q) => q.addEventListener("change", onChange));
  return () =>
    queries.forEach((q) => q.removeEventListener("change", onChange));
}

const getSnapshot = () =>
  window.matchMedia(FINE_POINTER).matches &&
  !window.matchMedia(REDUCED_MOTION).matches;

/**
 * ¿Se pueden activar los efectos que dependen del cursor?
 * Solo con puntero preciso y con capacidad de hover (ratón), y nunca con movimiento reducido.
 * En el servidor y en la hidratación es false: los efectos aparecen después, sin desajustes.
 */
export function useInteractiveEffects() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
