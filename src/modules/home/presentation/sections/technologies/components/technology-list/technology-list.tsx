import Image from "next/image";
import { Box } from "lucide-react";
import { TECHNOLOGY_LOGOS } from "@/modules/home/data";
import { cx } from "@/shared/lib/cx";

interface TechnologyListProps {
  items: readonly string[];
  /** Nombre accesible de la lista. */
  label: string;
  /** Muestra el logo de cada tecnología junto al nombre. */
  logos?: boolean;
  className?: string;
}

export function TechnologyList({
  items,
  label,
  logos,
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
          className={cx(
            "border-border bg-surface text-foreground hover:border-primary hover:text-primary flex items-center gap-2 rounded-md border py-1.5 pr-3 font-mono text-sm transition-[color,border-color,translate] motion-safe:hover:-translate-y-0.5",
            logos ? "pl-1.5" : "pl-3",
          )}
        >
          {logos && <TechnologyLogo name={name} />}
          {name}
        </li>
      ))}
    </ul>
  );
}

// En oscuro, placa clara detrás: los logos negros u oscuros se leen sin alterar sus colores.
function TechnologyLogo({ name }: { name: string }) {
  const file = TECHNOLOGY_LOGOS[name];

  return (
    <span
      aria-hidden
      className="dark:bg-foreground flex size-7 shrink-0 items-center justify-center rounded"
    >
      {file ? (
        <Image src={`/tech/${file}.svg`} alt="" width={20} height={20} />
      ) : (
        <Box className="text-primary dark:text-background size-5" />
      )}
    </span>
  );
}
