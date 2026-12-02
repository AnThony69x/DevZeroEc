"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { cx } from "@/shared/lib/cx";

interface NavLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

/** ¿Se está leyendo la sección `id` del inicio? Sin animaciones: también con movimiento reducido. */
function useSectionInView(id: string | undefined, pathname: string) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!id || pathname !== "/" || !("IntersectionObserver" in window)) return;
    // Next conserva ocultas las páginas visitadas: hay que observar la sección que se ve.
    const target = Array.from(
      document.querySelectorAll(`section[id="${id}"]`),
    ).find((node) => node.getClientRects().length > 0);
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    observer.observe(target);
    return () => {
      observer.disconnect();
      setInView(false);
    };
  }, [id, pathname]);

  return inView;
}

/**
 * Enlace de navegación. Marca la sección visible del inicio o, en una página interna, el enlace que le
 * corresponde (`/#x` ↔ `/x`). Cierra el menú móvil al pulsarlo.
 */
export function NavLink({ href, className, children }: NavLinkProps) {
  const pathname = usePathname();
  const section = href.split("#")[1];
  const inView = useSectionInView(section, pathname);
  const ownPage = section !== undefined && pathname === `/${section}`;
  const current =
    pathname === href
      ? "page"
      : ownPage
        ? "true"
        : inView
          ? "location"
          : undefined;

  return (
    <Link
      href={href}
      aria-current={current}
      data-active={ownPage || inView ? "" : undefined}
      onClick={(event) =>
        event.currentTarget.closest("details")?.removeAttribute("open")
      }
      className={cx(
        "nav-link text-muted hover:text-foreground aria-[current=page]:text-primary aria-[current=true]:text-primary data-active:text-foreground rounded-md px-3 py-2 text-sm transition-colors",
        className,
      )}
    >
      {children}
    </Link>
  );
}
