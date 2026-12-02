import { useTranslations } from "next-intl";

/** Línea superior, <h1> (LCP: no espera a ningún efecto) y párrafo. */
export function HeroContent() {
  const t = useTranslations("Hero");

  return (
    <>
      <p className="rise border-border bg-surface text-muted inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium tracking-widest uppercase">
        <span aria-hidden className="bg-primary size-1.5 rounded-full" />
        {t("eyebrow")}
      </p>
      <h1
        id="hero-title"
        className="font-display text-foreground mx-auto mt-6 max-w-4xl text-4xl font-semibold tracking-tighter text-balance sm:text-6xl lg:text-7xl"
      >
        {t.rich("title", {
          accent: (chunks) => <span className="text-primary">{chunks}</span>,
        })}
      </h1>
      <p className="text-muted mx-auto mt-6 max-w-2xl text-lg text-pretty">
        {t("text")}
      </p>
    </>
  );
}
