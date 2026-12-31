import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ContactAside } from "@/components/contact/ContactAside";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { isLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";

/** Metadata de `/contact`. */
export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "seo.contact" });
  return buildMetadata({ locale, page: "/contact", title: t("title"), description: t("description") });
}

/** `/contact`: formulario (RHF + Zod → `/api/contact`) y columna de contacto directo + CV. */
export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const [t, tf] = await Promise.all([
    getTranslations({ locale, namespace: "contact" }),
    getTranslations({ locale, namespace: "form" }),
  ]);

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      <div className="grid gap-10 pb-20 lg:grid-cols-[1.2fr_0.8fr]">
        <section aria-labelledby="form-title" className="relative">
          <h2 id="form-title" className="mb-6 font-display text-2xl font-semibold">{tf("title")}</h2>
          <ContactForm />
        </section>
        <ContactAside />
      </div>
    </>
  );
}
