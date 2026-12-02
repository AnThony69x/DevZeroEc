import { Eye, MapPin, Target, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { PRINCIPLES, type PrincipleIcon } from "@/modules/home/data";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { cx } from "@/shared/lib/cx";
import { ApproachCard, PillarsMap } from "./components";

// El enfoque tiene su propia tarjeta (con pasos); aquí solo los iconos de las pequeñas.
const ICONS: Partial<Record<PrincipleIcon, LucideIcon>> = {
  target: Target,
  eye: Eye,
};

const CARD =
  "border-border bg-surface hover:border-primary/50 h-full rounded-2xl border p-6 transition-[translate,border-color,box-shadow] duration-300 hover:shadow-[0_12px_40px_var(--glow)] motion-safe:hover:-translate-y-1 motion-reduce:transition-none";

export function AboutSection() {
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
      <ul
        data-motion="stagger"
        className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <li className="md:col-span-2 lg:row-span-2">
          <ApproachCard
            className={cx(
              CARD,
              "flex flex-col justify-center bg-[radial-gradient(120%_100%_at_100%_0%,var(--glow),transparent_60%)] sm:p-8",
            )}
          />
        </li>
        {PRINCIPLES.filter(({ id }) => id !== "approach").map(
          ({ id, icon }) => {
            const Icon = ICONS[icon] ?? Target;
            return (
              <li key={id}>
                <div className={CARD}>
                  <span
                    data-motion="draw"
                    className="bg-elevated text-primary flex size-10 items-center justify-center rounded-lg"
                  >
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="font-display text-foreground mt-4 font-semibold">
                    {t(`principles.${id}.title`)}
                  </h3>
                  <p className="text-muted mt-2 text-sm">
                    {t(`principles.${id}.text`)}
                  </p>
                </div>
              </li>
            );
          },
        )}
      </ul>
    </Section>
  );
}
