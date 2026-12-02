import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { FAQ_IDS } from "@/modules/home/data";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { FaqContactCard } from "./components";

export function FaqSection() {
  const t = useTranslations("Faq");

  return (
    <Section id="faq" className="bg-surface/40">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading id="faq-title" title={t("title")} />
          {/* En móvil la tarjeta va después de las preguntas (la segunda copia, abajo). */}
          <FaqContactCard className="mt-6 max-lg:hidden" />
        </div>
        {/* <details> nativo: teclado y estado accesibles sin JavaScript, respuestas siempre en el HTML.
            El mismo `name` deja una sola abierta a la vez. */}
        <div data-motion="stagger" className="grid gap-3">
          {FAQ_IDS.map((id, index) => (
            <details
              key={id}
              name="faq"
              open={index === 0}
              className="faq-item group border-border bg-surface open:border-primary hover:border-primary/60 rounded-xl border transition-colors open:bg-[color-mix(in_oklab,var(--primary)_7%,var(--surface))] motion-reduce:transition-none"
            >
              <summary className="text-foreground hover:text-primary flex cursor-pointer list-none items-center gap-4 rounded-xl p-5 font-medium transition-colors focus-visible:-outline-offset-2 motion-reduce:transition-none [&::-webkit-details-marker]:hidden">
                <span aria-hidden className="text-primary font-mono text-xs">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">{t(`items.${id}.question`)}</span>
                <ChevronDown
                  aria-hidden
                  className="text-primary size-5 shrink-0 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <p className="text-muted px-5 pb-5 sm:pl-13">
                {t(`items.${id}.answer`)}
              </p>
            </details>
          ))}
        </div>
        <FaqContactCard className="lg:hidden" />
      </div>
    </Section>
  );
}
