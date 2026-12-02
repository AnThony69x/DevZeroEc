import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonStyles } from "@/shared/components/ui/button";

const HIGHLIGHTS = ["web", "mobile", "business"] as const;

/** Llamadas a la acción del Hero y las tres cosas que construimos. */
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
          href="/#services"
          className={buttonStyles({ size: "lg", variant: "outline" })}
        >
          {t("secondary")}
        </Link>
      </div>
      <ul className="rise text-muted mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm [--delay:240ms]">
        {HIGHLIGHTS.map((id) => (
          <li key={id} className="flex items-center gap-2">
            <span aria-hidden className="bg-primary size-1 rounded-full" />
            {t(`highlights.${id}`)}
          </li>
        ))}
      </ul>
    </>
  );
}
