import {
  ArrowRight,
  Code2,
  MapPin,
  MessageSquare,
  Target,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { REASONS } from "@/modules/home/data";
import { buttonStyles } from "@/shared/components/ui/button";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { PillarsMap } from "./components";

const ICONS: Record<(typeof REASONS)[number], LucideIcon> = {
  tailored: Target,
  quality: Code2,
  communication: MessageSquare,
};

/** `more`: botón a la página «Nosotros» (en ella misma no se muestra). */
export function AboutSection({ more = true }: { more?: boolean }) {
  const t = useTranslations("About");

  return (
    <Section id="about">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            id="about-title"
            title={t("title")}
            description={t("text")}
          />
          <p className="border-border text-muted mt-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs">
            <MapPin aria-hidden className="text-primary size-3.5" />
            {t("madeIn")}
          </p>
        </div>
        <PillarsMap />
      </div>
      <ul data-motion="stagger" className="mt-12 grid gap-6 md:grid-cols-3">
        {REASONS.map((id) => {
          const Icon = ICONS[id];
          return (
            <li key={id}>
              <div className="border-border bg-surface hover:border-primary/50 h-full rounded-2xl border p-6 transition-[translate,border-color,box-shadow] duration-300 hover:shadow-[0_12px_40px_var(--glow)] motion-safe:hover:-translate-y-1 motion-reduce:transition-none">
                <span
                  data-motion="draw"
                  className="bg-elevated text-primary flex size-10 items-center justify-center rounded-lg"
                >
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="font-display text-foreground mt-4 font-semibold">
                  {t(`reasons.${id}.title`)}
                </h3>
                <p className="text-muted mt-2 text-sm">
                  {t(`reasons.${id}.text`)}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      {more && (
        <Link
          href="/about"
          className={buttonStyles({ variant: "outline", className: "mt-10" })}
        >
          {t("more")}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      )}
    </Section>
  );
}
