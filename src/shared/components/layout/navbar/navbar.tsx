import { Menu } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/shared/components/layout/container";
import { buttonStyles } from "@/shared/components/ui/button";
import { NavLink } from "@/shared/components/layout/nav-link";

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
  /** Llamada a la acción destacada (p. ej. pedir cotización). */
  cta: NavbarItem & { shortLabel: string };
  /** Controles de la derecha (tema, idioma…). */
  actions?: ReactNode;
}

export function Navbar({
  brand,
  items,
  navLabel,
  menuLabel,
  cta,
  actions,
}: NavbarProps) {
  return (
    <header className="navbar-scroll border-border bg-background/80 sticky top-0 z-50 border-b backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          className="font-display text-foreground flex items-center gap-2 text-lg font-semibold tracking-tight"
        >
          <Image
            src="/brand/devzeroec-logo.png"
            alt=""
            width={32}
            height={32}
            // En oscuro, placa clara: la mitad azul oscuro del logo se perdería sobre el fondo.
            className="dark:bg-foreground size-7 shrink-0 rounded-md max-[359px]:hidden sm:size-8 dark:p-0.5"
          />
          {brand}
        </Link>

        {/* Escritorio */}
        <nav aria-label={navLabel} className="relative hidden lg:block">
          <ul className="nav-in flex items-center gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
          <span
            aria-hidden
            data-motion="indicator"
            className="bg-primary pointer-events-none absolute bottom-0.5 left-0 h-px w-px origin-left opacity-0"
          />
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {actions}
          <Link
            href={cta.href}
            className={buttonStyles({
              variant: "outline",
              size: "sm",
              className: "max-sm:hidden",
            })}
          >
            <span className="xl:hidden">{cta.shortLabel}</span>
            <span className="hidden xl:inline">{cta.label}</span>
          </Link>

          {/* Móvil: <details> es accesible por teclado y no necesita JavaScript */}
          <details className="group relative lg:hidden">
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
                <li className="sm:hidden">
                  <NavLink href={cta.href} className="text-primary block">
                    {cta.label}
                  </NavLink>
                </li>
                {items.map((item) => (
                  <li key={item.href}>
                    <NavLink href={item.href} className="block">
                      {item.label}
                    </NavLink>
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
