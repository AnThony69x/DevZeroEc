import { Container } from "@/shared/components/layout/container";
import { HeroActions, HeroContent } from "./components";

// El <h1> es el LCP: no se anima ni espera a JavaScript.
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
      <Container className="flex min-h-[calc(100svh-4rem)] flex-col justify-center py-12 text-center">
        <div>
          <HeroContent />
          <HeroActions />
        </div>
      </Container>
    </section>
  );
}
