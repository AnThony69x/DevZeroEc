"use client";

import type { ComponentProps, PointerEvent } from "react";
import { useInteractiveEffects } from "@/shared/hooks/use-interactive-effects";
import { cx } from "@/shared/lib/cx";
import { CARD_CLASS } from "@/shared/lib/card-class";

/**
 * Tarjeta con un foco de luz (color de acento) que sigue al cursor.
 * Reimplementación propia, inspirada en `SpotlightCard` de React Bits: el foco solo existe con ratón.
 */
export function SpotlightCard({
  className,
  children,
  ...props
}: ComponentProps<"div">) {
  const enabled = useInteractiveEffects();

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--x",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--y",
      `${event.clientY - rect.top}px`,
    );
  };

  return (
    <div
      onPointerMove={enabled ? onPointerMove : undefined}
      className={cx(CARD_CLASS, "group relative overflow-hidden", className)}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 in-focus-visible:opacity-100"
        style={{
          background:
            "radial-gradient(300px circle at var(--x, 50%) var(--y, 50%), color-mix(in oklab, var(--primary) 16%, transparent), transparent 70%)",
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
