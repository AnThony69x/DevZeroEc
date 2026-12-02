"use client";

import { useEffect, useRef } from "react";
import { useInteractiveEffects } from "@/shared/hooks/use-interactive-effects";
import {
  alpha,
  shouldSpawn,
  spawn,
  step,
  type Particle,
} from "./code-particles-engine";

/**
 * Fragmentos de código (`const`, `=>`, `{ }`…) que brotan donde pasa el cursor.
 * Se dibuja sobre el elemento padre, que debe ser `position: relative`.
 *
 * - Solo con ratón (puntero preciso + hover) y sin movimiento reducido: si no, no renderiza nada.
 * - Canvas 2D, sin librerías. El bucle de animación solo corre mientras hay partículas.
 * - Color y fuente salen de los tokens, así que siguen al tema (claro/oscuro).
 */
export function CodeParticles() {
  const enabled = useInteractiveEffects();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!enabled || !canvas || !host || !ctx) return;

    let particles: Particle[] = [];
    let last: { x: number; y: number } | null = null;
    let frame = 0;
    let previous = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(host.clientWidth * dpr);
      canvas.height = Math.round(host.clientHeight * dpr);
    };

    const draw = () => {
      const styles = getComputedStyle(document.documentElement);
      const color = styles.getPropertyValue("--accent").trim() || "#39ff88";
      const font =
        styles.getPropertyValue("--font-jetbrains-mono").trim() || "monospace";

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = color;
      ctx.textBaseline = "middle";
      for (const p of particles) {
        ctx.globalAlpha = Math.max(0, alpha(p)) * 0.85;
        ctx.font = `${p.size}px ${font}`;
        ctx.fillText(p.glyph, p.x, p.y);
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      particles = step(particles, dt);
      draw();
      frame = particles.length ? requestAnimationFrame(tick) : 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = host.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (!shouldSpawn(last, x, y, particles.length)) return;
      last = { x, y };
      particles.push(spawn(x, y));
      if (!frame) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    const onPointerLeave = () => {
      last = null;
    };
    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
