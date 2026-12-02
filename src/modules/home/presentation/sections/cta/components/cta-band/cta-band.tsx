import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/shared/components/layout/container";
import { buttonStyles } from "@/shared/components/ui/button";

/** Llamada a la acción de una línea, justo después de los productos. */
export function CtaBand() {
  const t = useTranslations("Cta.band");

  return (
    <div className="py-8">
      <Container>
        <div className="border-primary/40 bg-elevated flex flex-col items-center justify-between gap-4 rounded-2xl border px-6 py-5 text-center sm:flex-row sm:text-left">
          <p className="font-display text-foreground text-lg font-semibold">
            {t("text")}
          </p>
          <Link href="/contact" className={buttonStyles({})}>
            {t("button")}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </Container>
    </div>
  );
}
