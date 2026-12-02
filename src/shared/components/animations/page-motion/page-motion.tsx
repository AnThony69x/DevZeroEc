"use client";

import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";

// Última página animada: distingue la primera carga de una navegación (cada página monta su propio PageMotion).
let lastPath: string | undefined;

/**
 * Motor de movimiento de la página (Anime.js, ADR-0016). Las secciones siguen siendo Server Components:
 * solo declaran `data-motion="…"` y este componente hoja anima.
 *
 * Va al FINAL de cada página, no en el layout: así su efecto corre cuando React ya hidrató el contenido.
 * Desde el layout escribía estilos antes de la hidratación y React avisaba de que el HTML no coincidía.
 * Anime.js se descarga después de montar y no se descarga con movimiento reducido.
 */
export function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let stop: (() => void) | undefined;
    import("./motion-runtime").then(({ startMotion }) => {
      if (cancelled) return;
      const navigated = lastPath !== undefined && lastPath !== pathname;
      lastPath = pathname;
      stop = startMotion(document.body, { navigated });
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [pathname]);

  return null;
}
