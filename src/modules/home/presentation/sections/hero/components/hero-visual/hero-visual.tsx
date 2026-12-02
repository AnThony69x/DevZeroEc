import { GridBackground } from "@/shared/components/animations/grid-background";
import { HeroEffects } from "@/modules/home/presentation/sections/hero/components/hero-effects";

/** Capas decorativas detrás del Hero: cuadrícula, foco de luz y fragmentos de código con el cursor. */
export function HeroVisual() {
  return (
    <>
      <GridBackground className="-z-20" />
      <div
        aria-hidden
        className="hero-glow pointer-events-none absolute inset-0 -z-10"
      />
      <HeroEffects />
    </>
  );
}
