import { useTranslations } from "next-intl";

const HIGHLIGHTS = ["web", "mobile", "business"] as const;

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
        className="font-display text-foreground mt-5 text-4xl font-semibold tracking-tight sm:text-5xl"
      >
        {t.rich("title", {
          accent: (chunks) => <span className="text-accent">{chunks}</span>,
        })}
      </h1>
      <p className="text-muted mt-6 max-w-xl text-lg">{t("text")}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {HIGHLIGHTS.map((id) => (
          <li
            key={id}
            className="border-border text-foreground rounded-full border px-3 py-1 text-sm"
          >
            {t(`highlights.${id}`)}
          </li>
        ))}
      </ul>
    </>
  );
}
