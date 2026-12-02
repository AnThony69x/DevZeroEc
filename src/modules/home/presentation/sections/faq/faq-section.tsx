import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { FAQ_IDS } from "@/modules/home/data";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";

export function FaqSection() {
  const t = useTranslations("Faq");

  return (
    <Section id="faq" className="bg-surface/40">
      <SectionHeading id="faq-title" title={t("title")} />
      {/* <details> nativo: accesible por teclado, sin JavaScript y con el texto siempre en el HTML */}
      <div className="mt-10 grid max-w-3xl gap-3">
        {FAQ_IDS.map((id) => (
          <details
            key={id}
            className="group border-border bg-surface rounded-xl border"
          >
            <summary className="text-foreground flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium [&::-webkit-details-marker]:hidden">
              {t(`items.${id}.question`)}
              <ChevronDown
                aria-hidden
                className="text-accent size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
              />
            </summary>
            <p className="text-muted px-5 pb-5">{t(`items.${id}.answer`)}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
