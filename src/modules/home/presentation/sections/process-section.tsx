import { useTranslations } from "next-intl";
import { PROCESS_STEPS } from "@/content/process";
import { Reveal } from "@/shared/presentation/components/animations/reveal";
import { Section } from "@/shared/presentation/components/layout/section";
import { SectionHeading } from "@/shared/presentation/components/ui/section-heading";

export function ProcessSection() {
  const t = useTranslations("Process");

  return (
    <Section id="process" className="bg-surface/40">
      <Reveal>
        <SectionHeading
          id="process-title"
          title={t("title")}
          description={t("text")}
        />
      </Reveal>
      <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {PROCESS_STEPS.map(({ id }, index) => (
          <Reveal
            as="li"
            key={id}
            delay={index * 90}
            className="border-border border-t pt-6"
          >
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
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
