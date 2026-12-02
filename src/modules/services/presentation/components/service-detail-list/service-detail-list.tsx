import { ArrowRight, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { SERVICES } from "@/content/services";
import { Link } from "@/i18n/navigation";
import { Container } from "@/shared/components/layout/container";
import { buttonStyles } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";

const POINTS = ["p1", "p2", "p3"] as const;

/** Detalle de cada servicio. Cada tarjeta tiene su ancla (`/services#web`). */
export function ServiceDetailList() {
  const t = useTranslations("ServicesPage");
  const tServices = useTranslations("Services.items");

  return (
    <div className="py-16 sm:py-20">
      <Container className="grid gap-6">
        {SERVICES.map(({ slug, icon: Icon }) => (
          <article
            key={slug}
            id={slug}
            aria-labelledby={`${slug}-title`}
            className="scroll-mt-24"
          >
            <Card className="grid gap-8 lg:grid-cols-2">
              <div>
                <Icon aria-hidden className="text-primary size-7" />
                <h2
                  id={`${slug}-title`}
                  className="font-display text-foreground mt-4 text-2xl font-semibold"
                >
                  {tServices(`${slug}.title`)}
                </h2>
                <p className="text-muted mt-3">{t(`items.${slug}.detail`)}</p>
              </div>
              <div>
                <ul className="grid gap-3">
                  {POINTS.map((point) => (
                    <li key={point} className="text-foreground flex gap-3">
                      <Check
                        aria-hidden
                        className="text-primary mt-1 size-4 shrink-0"
                      />
                      {t(`items.${slug}.points.${point}`)}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  aria-describedby={`${slug}-title`}
                  className={buttonStyles({
                    variant: "outline",
                    className: "mt-6",
                  })}
                >
                  {t("quote")}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            </Card>
          </article>
        ))}
      </Container>
    </div>
  );
}
