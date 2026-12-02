"use client";

import { useEffect, useState, type ComponentType } from "react";
import { useInteractiveEffects } from "@/shared/hooks/use-interactive-effects";

/**
 * Carga los fragmentos de código del cursor SOLO si hay ratón y no se pidió movimiento reducido:
 * en móvil o con movimiento reducido ese código ni se descarga. Va fuera de la ruta crítica, así que no
 * retrasa el <h1> (LCP). Se usa `import()` directo y no `next/dynamic`, que añade su propio código al JS inicial.
 */
export function HeroEffects() {
  const enabled = useInteractiveEffects();
  const [Particles, setParticles] = useState<ComponentType | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    import("@/shared/presentation/components/animations/code-particles").then(
      (module) => {
        if (!cancelled) setParticles(() => module.CodeParticles);
      },
    );
    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return Particles ? <Particles /> : null;
}
