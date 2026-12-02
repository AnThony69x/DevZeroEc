import { Menu } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/shared/components/layout/container";

export interface NavbarItem {
  href: string;
  label: string;
}

interface NavbarProps {
  brand: string;
  items: readonly NavbarItem[];
  /** Etiqueta accesible de la navegación principal. */
  navLabel: string;
  /** Texto del botón del menú en móvil. */
  menuLabel: string;
  /** Controles de la derecha (tema, idioma…). */
  actions?: ReactNode;
}

const linkClass =
  "text-muted hover:text-foreground rounded-md px-3 py-2 text-sm transition-colors";

export function Navbar({
  brand,
  items,
  navLabel,
  menuLabel,
  actions,
}: NavbarProps) {
  return (
    <header className="border-border bg-background/80 sticky top-0 z-50 border-b backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="font-display text-foreground text-lg font-semibold tracking-tight"
        >
          {brand}
        </Link>

        {/* Escritorio */}
        <nav aria-label={navLabel} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {actions}

          {/* Móvil: <details> es accesible por teclado y no necesita JavaScript */}
          <details className="group relative md:hidden">
            <summary
              aria-label={menuLabel}
              className="border-border text-foreground hover:bg-elevated flex size-10 cursor-pointer list-none items-center justify-center rounded-md border [&::-webkit-details-marker]:hidden"
            >
              <Menu aria-hidden className="size-5" />
            </summary>
            <nav
              aria-label={navLabel}
              className="border-border bg-surface absolute top-12 right-0 w-56 rounded-xl border p-2 shadow-lg"
            >
              <ul className="flex flex-col">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={`${linkClass} block`}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
