import { cx } from "@/shared/lib/cx";

interface TechnologyListProps {
  items: readonly string[];
  /** Nombre accesible de la lista. */
  label: string;
  className?: string;
}

export function TechnologyList({
  items,
  label,
  className,
}: TechnologyListProps) {
  return (
    <ul aria-label={label} className={cx("flex flex-wrap gap-2", className)}>
      {items.map((name) => (
        <li
          key={name}
          className="border-border bg-surface text-foreground hover:border-accent hover:text-accent rounded-md border px-3 py-1.5 font-mono text-sm transition-colors"
        >
          {name}
        </li>
      ))}
    </ul>
  );
}
