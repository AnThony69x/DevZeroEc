interface TechnologyListProps {
  items: readonly string[];
  /** Nombre accesible de la lista. */
  label: string;
}

export function TechnologyList({ items, label }: TechnologyListProps) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-3">
      {items.map((name) => (
        <li
          key={name}
          className="border-border bg-surface text-foreground rounded-md border px-4 py-2 font-mono text-sm"
        >
          {name}
        </li>
      ))}
    </ul>
  );
}
