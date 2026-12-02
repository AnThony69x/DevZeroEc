import {
  MessageSquare,
  RefreshCw,
  Search,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { APPROACH_STEPS } from "@/modules/home/data";

const ICONS = {
  understand: Search,
  iterate: RefreshCw,
  communicate: MessageSquare,
} satisfies Record<(typeof APPROACH_STEPS)[number], LucideIcon>;

/** «Nuestro enfoque»: tarjeta grande con tres pasos visuales unidos por una línea. */
export function ApproachCard({ className }: { className: string }) {
  const t = useTranslations("About");

  return (
    <div className={className}>
      <h3 className="font-display text-foreground text-2xl font-semibold">
        {t("principles.approach.title")}
      </h3>
      <p className="text-muted mt-2">{t("principles.approach.text")}</p>
      <ol data-motion="stagger" className="mt-8 grid gap-6 sm:grid-cols-3">
        {APPROACH_STEPS.map((id, index) => {
          const Icon = ICONS[id];
          return (
            <li key={id} className="relative flex gap-4 sm:block">
              {index < APPROACH_STEPS.length - 1 && (
                <span
                  aria-hidden
                  className="bg-primary/30 absolute top-12 bottom-[-1.5rem] left-6 w-px sm:top-6 sm:right-[-1.5rem] sm:bottom-auto sm:left-12 sm:h-px sm:w-auto"
                />
              )}
              <span className="border-primary bg-elevated text-primary flex size-12 shrink-0 items-center justify-center rounded-full border">
                <Icon aria-hidden className="size-5" />
              </span>
              <div>
                <h4 className="text-foreground font-semibold sm:mt-4">
                  {t(`steps.${id}.title`)}
                </h4>
                <p className="text-muted mt-1 text-sm">
                  {t(`steps.${id}.text`)}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
