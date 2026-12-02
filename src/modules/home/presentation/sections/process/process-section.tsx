import { useTranslations } from "next-intl";
import { PROCESS_STEPS } from "@/modules/home/data";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";

export function ProcessSection() {
  const t = useTranslations("Process");

  return (
    <Section id="process" className="bg-surface/40">
      <div>
        <SectionHeading
          id="process-title"
          title={t("title")}
          description={t("text")}
        />
      </div>
      <div aria-hidden className="bg-border mt-12 h-px w-full overflow-hidden">
        <span
          data-motion="line"
          className="bg-accent block h-full w-full origin-left"
        />
      </div>
      <ol
        data-motion="stagger"
        className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {PROCESS_STEPS.map(({ id }, index) => (
          <li key={id} className="border-border border-t pt-6">
            <span
              aria-hidden
              className="text-accent font-mono text-sm tracking-widest"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-foreground mt-3 text-lg font-semibold">
              {t(`steps.${id}.title`)}
            </h3>
            <p className="text-muted mt-2">{t(`steps.${id}.text`)}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
