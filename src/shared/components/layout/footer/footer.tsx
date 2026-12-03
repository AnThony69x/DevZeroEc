import { ArrowUp, Link2, Mail, MessageCircle } from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Container } from "@/shared/components/layout/container";

interface FooterLink {
  href: string;
  label: string;
}

// lucide no trae logos de marca: LinkedIn usa el icono de enlace.
const CHANNEL_ICONS = { whatsapp: MessageCircle, email: Mail, linkedin: Link2 };

interface FooterProps {
  brand: string;
  subtitle: string;
  description: string;
  location: string;
  rights: string;
  /** Columnas de enlaces, cada una con su título. */
  columns: readonly { title: string; links: readonly FooterLink[] }[];
  /** Solo los canales con dato real. */
  channels: readonly {
    id: keyof typeof CHANNEL_ICONS;
    href: string;
    label: string;
  }[];
  backToTop: string;
}

export function Footer({
  brand,
  subtitle,
  description,
  location,
  rights,
  columns,
  channels,
  backToTop,
}: FooterProps) {
  return (
    <footer className="border-border bg-surface border-t">
      <Container
        data-motion="stagger"
        className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-5"
      >
        <div className="lg:col-span-2">
          <p className="font-display text-foreground flex items-center gap-2 text-lg font-semibold">
            <Image
              src="/brand/devzeroec-logo.png"
              alt=""
              width={32}
              height={32}
              className="dark:bg-foreground size-8 shrink-0 rounded-md dark:p-0.5"
            />
            {brand}
          </p>
          <p className="text-muted mt-2 font-mono text-xs tracking-wide uppercase">
            {subtitle}
          </p>
          <p className="text-muted mt-4 max-w-sm text-sm">{description}</p>
          <p className="text-muted mt-3 text-sm">{location}</p>
          {channels.length > 0 && (
            <ul className="mt-4 flex gap-2">
              {channels.map(({ id, href, label }) => {
                const Icon = CHANNEL_ICONS[id];
                return (
                  <li key={id}>
                    <a
                      href={href}
                      aria-label={label}
                      title={label}
                      className="border-border text-muted hover:text-primary hover:border-primary flex size-11 items-center justify-center rounded-lg border transition-colors"
                    >
                      <Icon aria-hidden className="size-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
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
      <Container>
        {/* La línea va dentro del contenedor: mide lo mismo que el contenido. */}
        <div className="border-border flex items-center justify-between gap-4 border-t py-6">
          <p className="text-muted text-sm">{rights}</p>
          {/* «#top» sube al inicio sin JavaScript. */}
          <a
            href="#top"
            className="text-muted hover:text-primary hover:border-primary border-border inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border px-3 text-sm transition-colors"
          >
            <ArrowUp aria-hidden className="size-4" />
            <span className="max-sm:sr-only">{backToTop}</span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
