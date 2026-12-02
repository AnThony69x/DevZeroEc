import {
  Check,
  ClipboardCheck,
  Code2,
  PenTool,
  Rocket,
  Search,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { PROCESS_STEPS, type ProcessStepId } from "@/modules/home/data";
import { Section } from "@/shared/components/layout/section";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { cx } from "@/shared/lib/cx";
import { StepVisual } from "./components";

const ICONS: Record<ProcessStepId, LucideIcon> = {
  discover: Search,
  design: PenTool,
  build: Code2,
  test: ClipboardCheck,
  launch: Rocket,
  evolve: TrendingUp,
};

// Los estados los pone `PageMotion` (data-motion="timeline"). Sin `data-state` se ve el final.
export function ProcessSection() {
  const t = useTranslations("Process");

  return (
    <Section id="process" className="bg-surface/40">
      <div>
        <SectionHeading
          id="process-title"
          title={t("title")}
          description={t("text")}
        />
      </div>
      <div className="relative mt-12">
        <div
          data-motion="timeline"
          aria-hidden
          className="absolute top-6 bottom-0 left-[23px] w-0.5 lg:left-1/2 lg:-translate-x-1/2"
        >
          <svg
            viewBox="0 0 2 100"
            preserveAspectRatio="none"
            className="size-full fill-none"
          >
            <path d="M1 0V100" className="stroke-border" strokeWidth="2" />
            <path
              data-fill
              d="M1 0V100"
              className="stroke-primary"
              strokeWidth="2"
            />
          </svg>
        </div>
        <ol className="relative space-y-10 lg:space-y-6">
          {PROCESS_STEPS.map(({ id }, index) => {
            const Icon = ICONS[id];
            const right = index % 2 === 1;
            return (
              <li
                key={id}
                data-step
                className="group grid grid-cols-[3rem_1fr] items-start gap-4 lg:grid-cols-[1fr_3rem_1fr] lg:gap-8"
              >
                <span
                  data-node
                  className="border-primary bg-primary text-on-primary group-data-[state=pending]:border-border group-data-[state=pending]:bg-surface group-data-[state=pending]:text-muted relative flex size-12 items-center justify-center rounded-full border-2 transition-[color,background-color,border-color,box-shadow] duration-300 group-data-[state=current]:shadow-[0_0_0_6px_var(--glow),0_0_28px_var(--glow)] motion-reduce:transition-none lg:col-start-2 lg:row-start-1"
                >
                  <Icon aria-hidden className="size-5" />
                  <span
                    data-check
                    className="bg-surface border-primary text-primary absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full border transition-[opacity,scale] duration-300 group-data-[state=current]:scale-50 group-data-[state=current]:opacity-0 group-data-[state=pending]:scale-50 group-data-[state=pending]:opacity-0 motion-reduce:transition-none"
                  >
                    <Check aria-hidden className="size-3" strokeWidth={3} />
                  </span>
                </span>
                <div
                  className={cx(
                    "border-border bg-surface group-data-[state=current]:border-primary rounded-2xl border p-5 transition-[border-color,box-shadow] duration-300 group-data-[state=current]:shadow-[0_12px_40px_var(--glow)] motion-reduce:transition-none lg:row-start-1",
                    right ? "lg:col-start-3" : "lg:col-start-1",
                  )}
                >
                  <span
                    aria-hidden
                    className="text-primary font-mono text-sm tracking-widest"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-foreground mt-1 text-lg font-semibold">
                    {t(`steps.${id}.title`)}
                  </h3>
                  <p className="text-muted mt-2">{t(`steps.${id}.text`)}</p>
                  <StepVisual step={id} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
