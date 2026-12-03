import { useTranslations } from "next-intl";
import { TypedTitle } from "../typed-title";

const PHRASES = ["digital", "web", "mobile", "custom"] as const;

/** Línea superior, <h1> (LCP: se pinta completo desde el servidor) y párrafo. */
export function HeroContent() {
  const t = useTranslations("Hero");

  return (
    <>
      <p className="rise border-border bg-surface text-muted inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium tracking-widest uppercase">
        <span aria-hidden className="bg-primary size-1.5 rounded-full" />
        {t("eyebrow")}
      </p>
      <TypedTitle
        title={t("title")}
        lead={t("titleLead")}
        phrases={PHRASES.map((id) => t(`phrases.${id}`))}
        pauseLabel={t("pause")}
        resumeLabel={t("resume")}
      />
      <p className="text-muted mx-auto mt-10 max-w-2xl text-lg text-pretty">
        {t("text")}
      </p>
    </>
  );
}
