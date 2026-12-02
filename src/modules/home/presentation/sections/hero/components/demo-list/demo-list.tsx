import { useTranslations } from "next-intl";
import { cx } from "@/shared/lib/cx";

interface DemoListProps {
  rows: readonly { label: string; value: number }[];
  active: number;
  onSelect: (index: number) => void;
}

/** Lista seleccionable; el indicador lateral se desliza hasta la fila activa. */
export function DemoList({ rows, active, onSelect }: DemoListProps) {
  const t = useTranslations("Hero.demo");

  return (
    <ul
      aria-label={t("list")}
      className="border-border divide-border relative divide-y overflow-hidden rounded-xl border"
    >
      <li
        aria-hidden
        role="presentation"
        data-testid="demo-indicator"
        style={{ transform: `translateY(${active * 100}%)` }}
        className="bg-primary pointer-events-none absolute top-0 left-0 z-10 h-1/3 w-0.5 !border-0 transition-transform duration-300 ease-out motion-reduce:transition-none"
      />
      {rows.map((row, index) => (
        <li key={row.label} data-part="row">
          <button
            type="button"
            aria-pressed={index === active}
            onClick={() => onSelect(index)}
            className={cx(
              "flex h-14 w-full cursor-pointer items-center gap-3 px-4 text-left text-sm transition-colors focus-visible:-outline-offset-2",
              index === active ? "bg-elevated" : "hover:bg-elevated/60",
            )}
          >
            <span className="text-foreground min-w-0 flex-1 truncate">
              {row.label}
            </span>
            <span className="text-muted font-mono text-xs">{row.value}%</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
