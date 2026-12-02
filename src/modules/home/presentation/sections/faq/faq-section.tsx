import { ArrowRight, ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { FAQ_IDS } from "@/modules/home/data";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";

export function FaqSection() {
  const t = useTranslations("Faq");

  return (
    <Section id="faq" className="bg-surface/40">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading
            id="faq-title"
            title={t("title")}
            description={t("text")}
          />
          <Link
            href="/contact"
            className="text-primary mt-6 inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline"
          >
            {t("more")}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
        {/* <details> nativo: accesible por teclado, sin JavaScript y con el texto siempre en el HTML */}
        <div data-motion="stagger" className="grid gap-3">
          {FAQ_IDS.map((id) => (
            <details
              key={id}
              className="faq-item group border-border bg-surface open:border-primary/40 hover:border-primary/40 rounded-xl border transition-colors"
            >
              <summary className="text-foreground flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium [&::-webkit-details-marker]:hidden">
                {t(`items.${id}.question`)}
                <ChevronDown
                  aria-hidden
                  className="text-primary size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <p className="text-muted px-5 pb-5">{t(`items.${id}.answer`)}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
