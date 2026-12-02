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
    <ul
      data-motion="stagger"
      aria-label={label}
      className={cx("flex flex-wrap gap-2", className)}
    >
      {items.map((name) => (
        <li
          key={name}
          className="border-border bg-surface text-foreground hover:border-primary hover:text-primary rounded-md border px-3 py-1.5 font-mono text-sm transition-[color,border-color,translate] hover:-translate-y-0.5 motion-reduce:transform-none"
        >
          {name}
        </li>
      ))}
    </ul>
  );
}
