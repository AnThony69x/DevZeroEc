/** Primer elemento enfocable: permite a quien navega con teclado saltar la navegación. */
export function SkipLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="bg-accent text-accent-foreground sr-only fixed top-3 left-3 z-[60] rounded-md px-4 py-2 text-sm font-medium focus:not-sr-only"
    >
      {label}
    </a>
  );
}
