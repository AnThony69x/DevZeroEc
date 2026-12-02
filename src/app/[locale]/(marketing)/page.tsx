import { PageMotion } from "@/shared/components/animations/page-motion";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import {
  AboutSection,
  CtaSection,
  FaqSection,
  HeroSection,
  ProcessSection,
  ProjectsSection,
  ServicesSection,
  TechnologiesSection,
  WhyUsSection,
} from "@/modules/home";

// La página solo compone secciones; el contenido vive en modules/home y en messages/.
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <TechnologiesSection />
      <ServicesSection />
      <ProjectsSection />
      <AboutSection />
      <ProcessSection />
      <WhyUsSection />
      <FaqSection />
      <CtaSection />
      <PageMotion />
    </>
  );
}
