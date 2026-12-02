import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { CONTACT_CHANNELS, contactChannels } from "@/content/site";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/shared/components/animations/reveal";
import { Magnetic } from "@/shared/components/animations/magnetic";
import { Section } from "@/shared/components/layout/section";
import { buttonStyles } from "@/shared/components/ui/button";

export function CtaSection() {
  const t = useTranslations("Cta");

  return (
    <Section id="contact">
      <Reveal className="border-border bg-surface rounded-2xl border px-6 py-14 text-center sm:px-12">
        <p className="text-accent font-mono text-xs tracking-widest uppercase">
          {t("eyebrow")}
        </p>
        <h2
          id="contact-title"
          className="font-display text-foreground mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          {t("title")}
        </h2>
        <p className="text-muted mx-auto mt-4 max-w-xl text-lg">{t("text")}</p>
        <Magnetic className="mt-8">
          <Link
            href="/contact"
            className={buttonStyles({ size: "lg", shimmer: true })}
          >
            {t("button")}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </Magnetic>
        <p className="text-muted mt-6 text-sm">{t("note")}</p>
        {contactChannels(CONTACT_CHANNELS).length > 0 && (
          <ul className="mt-4 flex flex-wrap justify-center gap-4">
            {contactChannels(CONTACT_CHANNELS).map(({ id, href }) => (
              <li key={id}>
                <a
                  href={href}
                  className="text-accent underline underline-offset-4"
                >
                  {t(`channels.${id}`)}
                </a>
              </li>
            ))}
          </ul>
        )}
      </Reveal>
    </Section>
  );
}
