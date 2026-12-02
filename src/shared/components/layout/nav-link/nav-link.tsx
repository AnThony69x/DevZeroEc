"use client";

import type { ReactNode } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { cx } from "@/shared/lib/cx";

interface NavLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

/** Enlace de navegación que marca la página actual y cierra el menú móvil al pulsarlo. */
export function NavLink({ href, className, children }: NavLinkProps) {
  const current = usePathname() === href;

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      onClick={(event) =>
        event.currentTarget.closest("details")?.removeAttribute("open")
      }
      className={cx(
        "nav-link text-muted hover:text-foreground aria-[current=page]:text-primary data-active:text-foreground rounded-md px-3 py-2 text-sm transition-colors",
        className,
      )}
    >
      {children}
    </Link>
  );
}
