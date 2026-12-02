import { Bell } from "lucide-react";
import { useTranslations } from "next-intl";
import type { DemoNote } from "../hero-visual/hero-visual.data";

interface DemoPhoneProps {
  /** La primera es la más reciente. */
  notes: readonly DemoNote[];
  onNotify: () => void;
}

/** Teléfono de demostración: avisos y un botón que añade otro. */
export function DemoPhone({ notes, onNotify }: DemoPhoneProps) {
  const t = useTranslations("Hero.demo");

  return (
    <div
      role="group"
      aria-label={t("phone")}
      className="border-border bg-surface flex flex-col gap-3 rounded-[2rem] border-4 p-3 shadow-2xl shadow-black/20"
    >
      <span
        aria-hidden
        className="bg-foreground/15 mx-auto block h-1.5 w-16 rounded-full"
      />
      <ul
        aria-live="polite"
        aria-label={t("notifications")}
        className="flex h-52 flex-col gap-2 overflow-hidden"
      >
        {notes.map((note, index) => (
          <li
            key={note.id}
            data-part={index === 0 ? "note" : undefined}
            className="border-border bg-background flex gap-2 rounded-xl border p-2"
          >
            <Bell
              aria-hidden
              className="text-primary mt-0.5 size-3.5 shrink-0"
            />
            <span className="min-w-0">
              <span className="text-foreground block truncate text-xs font-semibold">
                {t(`notes.${note.kind}.title`)}
              </span>
              <span className="text-muted block truncate text-[0.7rem]">
                {t(`notes.${note.kind}.text`)}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onNotify}
        className="border-primary text-foreground hover:bg-elevated min-h-10 w-full cursor-pointer rounded-lg border px-2 text-xs font-medium transition-colors"
      >
        {t("notify")}
      </button>
    </div>
  );
}
