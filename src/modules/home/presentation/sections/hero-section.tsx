import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/shared/presentation/components/layout/container";
import { buttonStyles } from "@/shared/presentation/components/ui/button";
import { HeroTerminal } from "../components/hero-terminal";

export function HeroSection() {
  const t = useTranslations("Hero");

  return (
    <section aria-labelledby="hero-title">
      <Container className="grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="text-accent font-mono text-xs tracking-widest uppercase">
            {t("eyebrow")}
          </p>
          <h1
            id="hero-title"
            className="font-display text-foreground mt-5 text-5xl font-semibold tracking-tight sm:text-6xl"
          >
            {t.rich("title", {
              accent: (chunks) => <span className="text-accent">{chunks}</span>,
            })}
          </h1>
          <p className="text-muted mt-6 max-w-xl text-lg">{t("text")}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className={buttonStyles({ size: "lg" })}>
              {t("primary")}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
            <Link
              href="/#services"
              className={buttonStyles({ size: "lg", variant: "outline" })}
            >
              {t("secondary")}
            </Link>
          </div>
        </div>
        <HeroTerminal />
      </Container>
    </section>
  );
}
