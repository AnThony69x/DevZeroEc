import { useTranslations } from "next-intl";
import { useState } from "react";
import { cx } from "@/shared/lib/cx";

/** Gráfico de barras: resalta la barra bajo el cursor o con foco, atenúa las demás y muestra su valor. */
export function DemoChart({ values }: { values: readonly number[] }) {
  const t = useTranslations("Hero.demo");
  const [active, setActive] = useState<number | null>(null);
  // Solo dos barras destacan en reposo: la mayor (primario) y la segunda (acento decorativo).
  const [first, second] = [...values.keys()].sort(
    (a, b) => values[b] - values[a],
  );

  return (
    <div
      role="group"
      aria-label={t("chart")}
      onPointerLeave={() => setActive(null)}
      className="border-border bg-background flex h-40 gap-1 rounded-xl border px-2 pt-8 pb-3 sm:h-52 sm:gap-2 sm:px-4"
    >
      {values.map((value, index) => (
        <button
          key={index}
          type="button"
          aria-label={t("bar", {
            index: String(index + 1),
            value: String(value),
          })}
          onPointerEnter={() => setActive(index)}
          onFocus={() => setActive(index)}
          onBlur={() => setActive(null)}
          onClick={() => setActive(index)}
          className={cx(
            "relative flex h-full min-w-0 flex-1 cursor-pointer items-end rounded transition-opacity motion-reduce:transition-none",
            active !== null && active !== index && "opacity-40",
          )}
        >
          <span
            data-part="bar"
            style={{ height: `${value}%` }}
            className={cx(
              "block w-full origin-bottom rounded-t",
              index === active || index === first
                ? "bg-primary"
                : index === second
                  ? "bg-accent"
                  : "bg-primary/25",
            )}
          />
          {index === active && (
            <span
              role="tooltip"
              style={{ bottom: `calc(${value}% + 6px)` }}
              className={cx(
                "bg-foreground text-background absolute z-10 rounded px-2 py-0.5 font-mono text-xs",
                index === 0
                  ? "left-0"
                  : index === values.length - 1
                    ? "right-0"
                    : "left-1/2 -translate-x-1/2",
              )}
            >
              {value}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
