import { MessageCircleQuestion } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cx } from "@/shared/lib/cx";

export function FaqContactCard({ className }: { className?: string }) {
  const t = useTranslations("Faq");

  return (
    <div
      className={cx(
        "border-border bg-elevated rounded-2xl border p-6",
        className,
      )}
    >
      <p className="text-foreground">{t("text")}</p>
      <Link
        href="/contact"
        className="border-primary text-foreground hover:bg-surface mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors"
      >
        <MessageCircleQuestion aria-hidden className="text-primary size-4" />
        {t("more")}
      </Link>
    </div>
  );
}
