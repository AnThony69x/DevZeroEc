"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useInteractiveEffects } from "@/shared/hooks/use-interactive-effects";
import { cx } from "@/shared/lib/cx";

interface MagneticProps {
  children: ReactNode;
  /** Cuánto del desplazamiento del cursor se traslada al elemento (0–1). */
  strength?: number;
  /** Distancia (px) al borde a partir de la cual el elemento empieza a seguir al cursor. */
  radius?: number;
  className?: string;
}

/** Hace que el elemento se incline hacia el cursor cuando éste se acerca. Solo con ratón y sin movimiento reducido. */
export function Magnetic({
  children,
  strength = 0.3,
  radius = 90,
  className,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useInteractiveEffects();

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;

    const onPointerMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const outside = Math.hypot(
        Math.max(0, Math.abs(dx) - rect.width / 2),
        Math.max(0, Math.abs(dy) - rect.height / 2),
      );
      el.style.transform =
        outside > radius
          ? ""
          : `translate(${(dx * strength).toFixed(1)}px, ${(dy * strength).toFixed(1)}px)`;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      el.style.transform = "";
    };
  }, [enabled, strength, radius]);

  return (
    <div
      ref={ref}
      className={cx(
        "inline-block transition-transform duration-200 ease-out",
        className,
      )}
    >
      {children}
    </div>
  );
}
