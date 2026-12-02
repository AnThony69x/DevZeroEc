import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { CONTACT_CHANNELS, contactChannels } from "@/content/site";
import { Link } from "@/i18n/navigation";
import { Magnetic } from "@/shared/components/animations/magnetic";
import { Section } from "@/shared/components/layout/section";
import { DotNetwork } from "./components";

const BUTTON =
  "focus-visible:outline-panel-primary inline-flex min-h-14 items-center justify-center gap-2 rounded-xl px-8 text-base font-semibold transition-colors";

export function CtaSection() {
  const t = useTranslations("Cta");
  const whatsapp = contactChannels(CONTACT_CHANNELS).find(
    (channel) => channel.id === "whatsapp",
  );

  return (
    <Section id="contact" className="py-10 sm:py-12">
      <div className="border-panel-primary/30 bg-panel relative isolate overflow-hidden rounded-3xl border px-6 py-12 text-center shadow-[0_20px_60px_var(--glow)] sm:px-12 sm:py-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_90%_at_50%_0%,color-mix(in_oklab,var(--panel-primary)_28%,transparent),transparent_70%)]"
        />
        <DotNetwork />
        <div data-motion="stagger">
          <p className="text-panel-primary font-mono text-xs tracking-widest uppercase">
            {t("eyebrow")}
          </p>
          <h2
            id="contact-title"
            className="font-display text-panel-foreground mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tighter text-balance sm:text-5xl"
          >
            {t.rich("title", {
              accent: (chunks) => (
                <span className="text-panel-primary">{chunks}</span>
              ),
            })}
          </h2>
          <p className="text-panel-muted mx-auto mt-4 max-w-xl text-lg">
            {t("text")}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Magnetic strength={0.2} radius={60}>
              <Link
                href="/contact"
                className={`${BUTTON} bg-panel-primary text-panel-on-primary hover:bg-panel-foreground`}
              >
                {t("button")}
                <ArrowRight aria-hidden className="size-5" />
              </Link>
            </Magnetic>
            {whatsapp && (
              <a
                href={whatsapp.href}
                className={`${BUTTON} border-panel-primary text-panel-foreground hover:bg-panel-primary/15 border`}
              >
                <MessageCircle aria-hidden className="size-5" />
                {t("channels.whatsapp")}
              </a>
            )}
          </div>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {t("note")
              .split(" · ")
              .map((note) => (
                <li
                  key={note}
                  className="text-panel-muted flex items-center gap-2 text-sm"
                >
                  <Check aria-hidden className="text-panel-primary size-4" />
                  {note}
                </li>
              ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
