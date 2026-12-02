import { Link } from "@/i18n/navigation";
import { Container } from "@/shared/components/layout/container";

interface FooterLink {
  href: string;
  label: string;
}

interface FooterProps {
  brand: string;
  subtitle: string;
  description: string;
  location: string;
  rights: string;
  /** Columnas de enlaces, cada una con su título. */
  columns: readonly { title: string; links: readonly FooterLink[] }[];
}

export function Footer({
  brand,
  subtitle,
  description,
  location,
  rights,
  columns,
}: FooterProps) {
  return (
    <footer className="border-border bg-surface border-t">
      <Container
        data-motion="stagger"
        className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-5"
      >
        <div className="lg:col-span-2">
          <p className="font-display text-foreground text-lg font-semibold">
            {brand}
          </p>
          <p className="text-muted mt-2 font-mono text-xs tracking-wide uppercase">
            {subtitle}
          </p>
          <p className="text-muted mt-4 max-w-sm text-sm">{description}</p>
          <p className="text-muted mt-3 text-sm">{location}</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <p className="text-foreground text-sm font-semibold">
              {column.title}
            </p>
            <ul className="mt-3 grid gap-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted hover:text-foreground text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
      <Container className="border-border border-t py-6">
        <p className="text-muted text-sm">{rights}</p>
      </Container>
    </footer>
  );
}
