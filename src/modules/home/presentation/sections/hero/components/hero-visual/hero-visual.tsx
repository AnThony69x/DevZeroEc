import {
  BarChart3,
  Bell,
  LayoutDashboard,
  Layers,
  Settings,
  Smartphone,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { cx } from "@/shared/lib/cx";

const NAV_ICONS = [LayoutDashboard, BarChart3, Layers, Smartphone, Settings];
const BARS = [38, 52, 44, 66, 58, 78, 70, 92, 64, 84, 74, 96];
const ROWS = ["w-3/4", "w-1/2", "w-2/3"];

/** Barra sin texto: las maquetas son ilustrativas y no muestran datos, cifras ni clientes. */
const line = (className: string) => (
  <span className={cx("bg-foreground/10 block h-2 rounded-full", className)} />
);

/**
 * Composición de producto (panel web y app móvil) dibujada solo con tokens: sin imágenes ni JavaScript.
 * Es decorativa, así que queda fuera del árbol de accesibilidad.
 */
export function HeroVisual() {
  const t = useTranslations("Hero");

  return (
    <div
      data-motion="story"
      className="rise relative mx-auto mt-16 max-w-5xl text-left sm:mt-20"
    >
      <div
        aria-hidden
        data-motion="tilt"
        className="border-border bg-surface overflow-hidden rounded-2xl border shadow-2xl shadow-black/20"
      >
        <div className="border-border flex items-center gap-1.5 border-b px-4 py-3">
          <span className="bg-foreground/15 size-2.5 rounded-full" />
          <span className="bg-foreground/15 size-2.5 rounded-full" />
          <span className="bg-foreground/15 size-2.5 rounded-full" />
          <span className="bg-elevated mx-auto h-5 w-1/3 rounded-md" />
        </div>
        <div className="flex">
          <div className="border-border hidden w-48 flex-col gap-2 border-r p-4 md:flex">
            {NAV_ICONS.map((Icon, index) => (
              <span
                key={index}
                className={cx(
                  "flex items-center gap-3 rounded-lg p-2",
                  index === 0 ? "bg-elevated text-accent" : "text-muted",
                )}
              >
                <Icon className="size-4" />
                {line("w-20")}
              </span>
            ))}
          </div>
          <div className="min-w-0 flex-1 space-y-4 p-4 sm:p-6">
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {ROWS.map((width) => (
                <div
                  key={width}
                  className="border-border bg-background space-y-3 rounded-xl border p-3 sm:p-4"
                >
                  {line("w-1/2")}
                  <span
                    className={cx("bg-accent/70 block h-3 rounded", width)}
                  />
                </div>
              ))}
            </div>
            <div
              data-motion="bars"
              className="border-border bg-background flex h-36 items-end gap-1.5 rounded-xl border p-4 sm:h-52 sm:gap-3"
            >
              {BARS.map((height, index) => (
                <span
                  key={index}
                  style={{ height: `${height}%` }}
                  className="from-accent/10 to-accent/70 flex-1 origin-bottom rounded-t bg-linear-to-t"
                />
              ))}
            </div>
            <div className="border-border divide-border divide-y rounded-xl border">
              {ROWS.map((width, index) => (
                <div
                  key={width}
                  className="relative flex items-center gap-3 overflow-hidden p-3"
                >
                  {index === 0 && (
                    <span
                      data-story="order"
                      className="bg-accent/15 border-accent absolute inset-0 border-l-2 opacity-0"
                    />
                  )}
                  <span className="bg-elevated size-7 shrink-0 rounded-full" />
                  <span className="flex-1">{line(width)}</span>
                  <span
                    data-story={index === 0 ? "status" : undefined}
                    className="bg-accent/20 h-4 w-12 rounded-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div
        aria-hidden
        style={{ "--delay": "250ms" } as React.CSSProperties}
        className="rise absolute -right-4 -bottom-10 hidden w-44 sm:block lg:-right-12 lg:w-52"
      >
        <div
          data-motion="float"
          className="border-border bg-surface relative space-y-3 rounded-[2rem] border-4 p-3 shadow-2xl shadow-black/30"
        >
          <span className="bg-foreground/15 mx-auto block h-1.5 w-16 rounded-full" />
          <div
            data-story="toast"
            className="border-accent/40 bg-elevated absolute inset-x-2 top-8 z-10 flex items-center gap-2 rounded-xl border p-2.5 opacity-0 shadow-lg"
          >
            <span data-story="bell" className="text-accent block origin-top">
              <Bell className="size-4" />
            </span>
            <span className="flex-1 space-y-1.5">
              {line("w-3/4")}
              {line("w-1/2")}
            </span>
          </div>
          <div className="from-accent/60 to-accent/10 h-24 rounded-2xl bg-linear-to-br" />
          {ROWS.map((width) => (
            <div key={width} className="bg-background space-y-2 rounded-xl p-3">
              {line(width)}
              {line("w-1/3")}
            </div>
          ))}
          <div className="bg-accent mx-auto h-8 w-full rounded-lg" />
        </div>
      </div>
      <p className="text-muted mt-16 text-center font-mono text-xs tracking-widest uppercase">
        {t("disciplines")}
      </p>
    </div>
  );
}
