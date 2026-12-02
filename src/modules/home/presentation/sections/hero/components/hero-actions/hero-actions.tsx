import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonStyles } from "@/shared/components/ui/button";

/** Llamadas a la acción del Hero. */
export function HeroActions() {
  const t = useTranslations("Hero");

  return (
    <>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/contact"
          className={buttonStyles({ size: "lg", shimmer: true })}
        >
          {t("primary")}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
        <Link
          href="/#services"
          className={buttonStyles({ size: "lg", variant: "outline" })}
        >
          {t("secondary")}
        </Link>
      </div>
      <p className="text-muted mt-8 font-mono text-xs tracking-widest uppercase">
        {t("disciplines")}
      </p>
    </>
  );
}
