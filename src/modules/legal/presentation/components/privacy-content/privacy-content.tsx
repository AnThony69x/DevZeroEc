import { TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/shared/components/layout/container";

const SECTIONS = [
  "collected",
  "use",
  "providers",
  "cookies",
  "retention",
  "rights",
] as const;

export function PrivacyContent() {
  const t = useTranslations("Privacy");

  return (
    <div className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl">
          <p
            role="note"
            className="border-border bg-surface text-foreground flex gap-3 rounded-xl border p-4 text-sm"
          >
            <TriangleAlert
              aria-hidden
              className="text-primary size-5 shrink-0"
            />
            {t("draft")}
          </p>
          {SECTIONS.map((id) => (
            <section
              key={id}
              aria-labelledby={`privacy-${id}`}
              className="mt-10"
            >
              <h2
                id={`privacy-${id}`}
                className="font-display text-foreground text-xl font-semibold"
              >
                {t(`sections.${id}.title`)}
              </h2>
              <p className="text-muted mt-3">{t(`sections.${id}.text`)}</p>
            </section>
          ))}
          <Link
            href="/contact"
            className="text-primary mt-10 inline-block underline underline-offset-4"
          >
            {t("contact")}
          </Link>
        </div>
      </Container>
    </div>
  );
}
