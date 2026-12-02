"use client";

import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";

/**
 * Motor de movimiento de la página (Anime.js, ADR-0016). Las secciones siguen siendo Server Components:
 * solo declaran `data-motion="…"` y este componente hoja anima.
 *
 * Anime.js se descarga después de montar (no pesa en la ruta crítica) y no se descarga si se pidió
 * movimiento reducido. Sin JavaScript, todo el contenido es visible.
 */
export function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let stop: (() => void) | undefined;
    import("./motion-runtime").then(({ startMotion }) => {
      if (!cancelled) stop = startMotion(document.body);
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [pathname]);

  return null;
}
