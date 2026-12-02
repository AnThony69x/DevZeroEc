import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { AboutSection } from "@/modules/home/presentation/sections/about-section";
import { CtaSection } from "@/modules/home/presentation/sections/cta-section";
import { HeroSection } from "@/modules/home/presentation/sections/hero-section";
import { ProcessSection } from "@/modules/home/presentation/sections/process-section";
import { ProjectsSection } from "@/modules/home/presentation/sections/projects-section";
import { ServicesSection } from "@/modules/home/presentation/sections/services-section";
import { TechnologiesSection } from "@/modules/home/presentation/sections/technologies-section";

// La página solo compone secciones; el contenido vive en modules/home y en messages/.
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TechnologiesSection />
      <ProjectsSection />
      <ProcessSection />
      <CtaSection />
    </>
  );
}
