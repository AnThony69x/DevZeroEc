import { Container } from "@/shared/components/layout/container";
import {
  HeroActions,
  HeroContent,
  HeroTerminal,
  HeroVisual,
} from "./components";

// El Hero no usa <Reveal>: su <h1> es el LCP y no puede esperar a JavaScript.
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      <HeroVisual />
      <Container className="grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <HeroContent />
          <HeroActions />
        </div>
        <HeroTerminal />
      </Container>
    </section>
  );
}
