import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ContactCTA } from "@/components/sections/ContactCTA";
import { DualIdentity } from "@/components/sections/DualIdentity";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { ShowreelSection } from "@/components/sections/ShowreelSection";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import { heroRoles } from "@/content/data/profile";
import { sections, siteConfig } from "@/content/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { isLocale, type Locale } from "@/lib/i18n";
import { pickText } from "@/lib/localized";
import { buildMetadata, siteUrl } from "@/lib/seo";

/** Metadata SEO de la home: título absoluto, descripción, OG, hreflang y keywords. */
export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const [base, t] = await Promise.all([
    buildMetadata({ locale }),
    getTranslations({ locale, namespace: "metadata" }),
  ]);

  return {
    ...base,
    title: { absolute: t("title") },
    keywords: t("keywords").split(",").map((keyword) => keyword.trim()),
  };
}

/** Datos estructurados `Person` (schema.org) para buscadores. */
async function PersonJsonLd({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "hero" });
  const { social, email } = siteConfig;

  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: t("name"),
    jobTitle: pickText(locale, heroRoles[0] ?? { es: "", en: "" }),
    description: t("bio"),
    url: `${siteUrl}/${locale}`,
    email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Medellín",
      addressCountry: "CO",
    },
    sameAs: [social.linkedin, social.github, social.previousPortfolio],
  };

  return <JsonLd data={data} />;
}

/**
 * Home: una sola página larga con secciones ancladas, en este orden:
 * Hero → #dual → marquee de stack → #featured → #showreel → #experience →
 * #contact-cta. El `<main>` y el Container los aporta `layout.tsx`.
 */
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  setRequestLocale(locale);

  return (
    <>
      <PersonJsonLd locale={locale} />
      <Hero />
      {sections.home.dual && <DualIdentity />}
      {sections.home.skills && <SkillsMarquee />}
      {sections.home.featured && <FeaturedProjects />}
      {sections.home.showreel && <ShowreelSection />}
      {sections.home.experience && <ExperienceTimeline />}
      <ContactCTA />
    </>
  );
}
