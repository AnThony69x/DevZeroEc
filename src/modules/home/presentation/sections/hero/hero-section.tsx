import { Container } from "@/shared/components/layout/container";
import { HeroActions, HeroContent, HeroVisual } from "./components";

// El Hero no usa <Reveal>: su <h1> es el LCP y no puede esperar a JavaScript.
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      <div
        aria-hidden
        className="hero-glow pointer-events-none absolute inset-0 -z-10"
      />
      <Container className="pt-20 pb-16 text-center sm:pt-28">
        <HeroContent />
        <HeroActions />
        <HeroVisual />
      </Container>
    </section>
  );
}
