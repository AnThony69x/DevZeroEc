"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { cx } from "@/shared/lib/cx";

const TYPE_MS = 65;
const DELETE_MS = 35;
const HOLD_MS = 2200;
const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

interface TypedTitleProps {
  /** Título completo y estable: es el nombre que oye un lector de pantalla. */
  title: string;
  lead: string;
  /** La primera se pinta en el servidor (es el LCP) y es la que queda con movimiento reducido. */
  phrases: readonly string[];
  pauseLabel: string;
  resumeLabel: string;
}

/** <h1> del Hero: la segunda línea se borra y se escribe con la siguiente frase. */
export function TypedTitle({
  title,
  lead,
  phrases,
  pauseLabel,
  resumeLabel,
}: TypedTitleProps) {
  // false en el servidor y al hidratar: el primer pintado es el título completo.
  const motion = useSyncExternalStore(
    subscribe,
    () => !window.matchMedia(REDUCED).matches,
    () => false,
  );
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState({
    index: 0,
    length: phrases[0].length,
    deleting: false,
  });
  const phrase = phrases[step.index % phrases.length];
  const full = !step.deleting && step.length >= phrase.length;

  useEffect(() => {
    if (!motion || paused) return;
    const timer = setTimeout(
      () =>
        setStep(({ index, length, deleting }) => {
          const word = phrases[index % phrases.length];
          if (deleting) {
            return length > 0
              ? { index, length: length - 1, deleting }
              : {
                  index: (index + 1) % phrases.length,
                  length,
                  deleting: false,
                };
          }
          return length < word.length
            ? { index, length: length + 1, deleting }
            : { index, length, deleting: true };
        }),
      full ? HOLD_MS : step.deleting ? DELETE_MS : TYPE_MS,
    );
    return () => clearTimeout(timer);
  }, [motion, paused, step, full, phrases]);

  // En pausa o sin movimiento se ve la frase entera, nunca a medias.
  const shown = !motion
    ? phrases[0]
    : paused
      ? phrase
      : phrase.slice(0, step.length);

  return (
    <div className="relative">
      <h1
        id="hero-title"
        aria-label={title}
        className="font-display text-foreground mx-auto mt-6 max-w-4xl text-4xl font-semibold tracking-tighter text-balance sm:text-6xl lg:text-7xl"
      >
        {lead}{" "}
        {/* Todas las frases ocupan la misma celda (invisibles): el alto no cambia al escribir. */}
        <span className="text-primary grid">
          <span className="col-start-1 row-start-1">
            {shown}
            {motion && (
              <span
                aria-hidden
                className={cx(
                  "bg-primary ml-1 inline-block h-[0.8em] w-[0.06em] align-baseline",
                  full && !paused && "motion-safe:animate-pulse",
                )}
              />
            )}
          </span>
          {phrases.map((item) => (
            <span
              key={item}
              aria-hidden
              data-size={item}
              className="invisible col-start-1 row-start-1 before:content-[attr(data-size)]"
            />
          ))}
        </span>
      </h1>
      {/* WCAG 2.2.2: lo que se mueve solo se puede detener. No se ve ni ocupa sitio: solo aparece
          al llegar con el teclado. */}
      {motion && (
        <button
          type="button"
          onClick={() => {
            if (!paused)
              setStep({ ...step, length: phrase.length, deleting: false });
            setPaused(!paused);
          }}
          aria-label={paused ? resumeLabel : pauseLabel}
          className="bg-surface border-primary text-primary pointer-events-none absolute top-full left-1/2 flex size-8 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border opacity-0 focus-visible:pointer-events-auto focus-visible:opacity-100"
        >
          {paused ? (
            <Play aria-hidden className="size-3.5" />
          ) : (
            <Pause aria-hidden className="size-3.5" />
          )}
        </button>
      )}
    </div>
  );
}
