"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/** Enlaces (no botones) al mismo contenido en cada idioma: funcionan sin JavaScript y son rastreables. */
export function LanguageSwitcher() {
  const t = useTranslations("Common.language");
  const current = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t("label")}>
      <ul className="border-border flex rounded-md border p-0.5">
        {routing.locales.map((locale) => (
          <li key={locale}>
            <Link
              href={pathname}
              locale={locale}
              lang={locale}
              hrefLang={locale}
              title={t(locale)}
              // El nombre accesible empieza por el texto visible («ES»): WCAG 2.5.3.
              aria-label={`${locale.toUpperCase()}, ${t(locale)}`}
              aria-current={locale === current ? "true" : undefined}
              className="text-muted hover:text-foreground aria-[current=true]:bg-elevated aria-[current=true]:text-primary flex h-9 min-w-9 items-center justify-center rounded-[5px] px-2 font-mono text-xs font-medium uppercase transition-colors max-sm:h-8 max-sm:min-w-8"
            >
              {locale}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
