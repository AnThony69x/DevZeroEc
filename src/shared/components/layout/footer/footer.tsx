import { Container } from "@/shared/components/layout/container";

interface FooterProps {
  brand: string;
  subtitle: string;
  rights: string;
}

export function Footer({ brand, subtitle, rights }: FooterProps) {
  return (
    <footer className="border-border bg-surface border-t">
      <Container className="flex flex-col gap-2 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-foreground font-semibold">{brand}</p>
          <p className="text-muted font-mono text-xs tracking-wide uppercase">
            {subtitle}
          </p>
        </div>
        <p className="text-muted text-sm">{rights}</p>
      </Container>
    </footer>
  );
}
