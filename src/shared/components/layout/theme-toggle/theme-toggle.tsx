"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const OPTIONS = [
  { value: "system", Icon: Monitor },
  { value: "light", Icon: Sun },
  { value: "dark", Icon: Moon },
] as const;

const subscribe = () => () => {};

/** Sistema / Claro / Oscuro. El tema real solo se conoce en el navegador. */
export function ThemeToggle() {
  const t = useTranslations("Common.theme");
  const { theme, setTheme } = useTheme();
  // false en el servidor y en la hidratación, true después: evita el desajuste de aria-pressed
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return (
    <div
      role="group"
      aria-label={t("label")}
      className="border-border inline-flex rounded-md border p-0.5"
    >
      {OPTIONS.map(({ value, Icon }) => (
        <button
          key={value}
          type="button"
          aria-pressed={mounted && theme === value}
          aria-label={t(value)}
          title={t(value)}
          onClick={() => setTheme(value)}
          className="text-muted hover:text-foreground aria-pressed:bg-elevated aria-pressed:text-primary flex size-9 items-center justify-center rounded-[5px] transition-colors max-sm:size-8"
        >
          <Icon aria-hidden className="size-4" />
        </button>
      ))}
    </div>
  );
}
