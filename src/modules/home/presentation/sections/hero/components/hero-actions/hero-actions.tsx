import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonStyles } from "@/shared/components/ui/button";

/** Llamadas a la acción del Hero: al formulario y a los productos. */
export function HeroActions() {
  const t = useTranslations("Hero");

  return (
    <>
      <div className="rise mt-10 flex flex-wrap justify-center gap-3 [--delay:120ms]">
        <Link
          href="/contact"
          className={buttonStyles({ size: "lg", shimmer: true })}
        >
          {t("primary")}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
        <Link
          href="/#projects"
          className={buttonStyles({ size: "lg", variant: "outline" })}
        >
          {t("secondary")}
        </Link>
      </div>
    </>
  );
}
