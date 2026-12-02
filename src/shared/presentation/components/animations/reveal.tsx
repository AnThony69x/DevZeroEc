"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

interface RevealProps {
  children: ReactNode;
  /** Elemento HTML a renderizar (por ejemplo "li" dentro de una lista). */
  as?: ElementType;
  className?: string;
  /** Retraso en ms, para escalonar varios elementos. */
  delay?: number;
}

/**
 * Entrada suave al hacer scroll (opacidad, desenfoque y desplazamiento), con CSS y IntersectionObserver.
 *
 * Diseñado para no romper nada:
 *  - El contenido es visible en el HTML del servidor: sin JavaScript, buscadores y lectores de pantalla lo ven.
 *  - Solo se oculta tras montar y únicamente si está bajo el pliegue: lo que ya se ve al cargar no parpadea.
 *  - Con movimiento reducido no se oculta nunca.
 *  - No se usa en el Hero: el <h1> es el LCP y no puede esperar a JavaScript.
 */
export function Reveal({
  children,
  as: Tag = "div",
  className,
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // ya visible

    el.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "visible";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      delete el.dataset.reveal;
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={className}
      style={
        delay
          ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties)
          : undefined
      }
    >
      {children}
    </Tag>
  );
}
