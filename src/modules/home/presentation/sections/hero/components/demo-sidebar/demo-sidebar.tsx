import { useTranslations } from "next-intl";
import { cx } from "@/shared/lib/cx";
import { DEMO_VIEWS, type DemoViewId } from "../hero-visual/hero-visual.data";

interface DemoSidebarProps {
  active: DemoViewId;
  onSelect: (view: DemoViewId) => void;
}

/** Vistas de la demostración: fila en móvil, columna en escritorio. */
export function DemoSidebar({ active, onSelect }: DemoSidebarProps) {
  const t = useTranslations("Hero.demo");

  return (
    <div
      role="toolbar"
      aria-label={t("sidebar")}
      className="border-border flex justify-center gap-2 border-b p-3 md:w-20 md:flex-col md:items-center md:justify-start md:border-r md:border-b-0"
    >
      {DEMO_VIEWS.map(({ id, icon: Icon }) => (
        <button
          key={id}
          type="button"
          aria-label={t(`views.${id}.name`)}
          title={t(`views.${id}.name`)}
          aria-pressed={id === active}
          onClick={() => onSelect(id)}
          className={cx(
            "flex size-11 cursor-pointer items-center justify-center rounded-lg transition-colors",
            id === active
              ? "bg-elevated text-primary"
              : "text-muted hover:bg-elevated hover:text-foreground",
          )}
        >
          <Icon aria-hidden className="size-5" />
        </button>
      ))}
    </div>
  );
}
