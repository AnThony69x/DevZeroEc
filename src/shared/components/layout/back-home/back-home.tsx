import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/**
 * Regreso al inicio desde una página interna, a la sección de origen si la hay. Es un enlace normal:
 * funciona aunque se haya entrado directo por la URL (no depende del historial).
 */
export function BackHome({ section }: { section?: string }) {
  const t = useTranslations("Common");

  return (
    <Link
      href={section ? `/#${section}` : "/"}
      className="text-muted hover:text-primary mb-6 inline-flex min-h-10 items-center gap-2 text-sm font-medium transition-colors"
    >
      <ArrowLeft aria-hidden className="size-4" />
      {t("backHome")}
    </Link>
  );
}
