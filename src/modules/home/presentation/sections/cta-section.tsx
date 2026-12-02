import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Section } from "@/shared/presentation/components/layout/section";
import { buttonStyles } from "@/shared/presentation/components/ui/button";

export function CtaSection() {
  const t = useTranslations("Cta");

  return (
    <Section id="contact">
      <div className="border-border bg-surface rounded-2xl border px-6 py-14 text-center sm:px-12">
        <h2
          id="contact-title"
          className="font-display text-foreground mx-auto max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          {t("title")}
        </h2>
        <p className="text-muted mx-auto mt-4 max-w-xl text-lg">{t("text")}</p>
        <Link
          href="/contact"
          className={buttonStyles({ size: "lg", className: "mt-8" })}
        >
          {t("button")}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </Section>
  );
}
