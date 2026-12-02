import { useTranslations } from "next-intl";

/** Línea superior, <h1> (LCP: no espera a ningún efecto) y párrafo. */
export function HeroContent() {
  const t = useTranslations("Hero");

  return (
    <>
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
    </>
  );
}
