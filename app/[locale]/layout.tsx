import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { AnimatedBackground } from "@/components/layout/AnimatedBackground";
import { Analytics } from "@/components/layout/Analytics";
import { Footer } from "@/components/layout/Footer";
import { LazyEffects } from "@/components/layout/LazyEffects";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Container } from "@/components/ui/Container";
import { PRELOADER_STORAGE_KEY } from "@/content/data/site";
import { fontVariables } from "@/lib/fonts";
import { isLocale, locales } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";

/** Pre-renderiza una variante estática por idioma. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/** Metadata base (title, description, OG, hreflang) por idioma. */
export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildMetadata({ locale });
}

/**
 * Script inline: marca `data-hard` (carga inicial del documento: sin animación `page-in`, para
 * que el contenido se pinte en el primer frame) y `data-preloader="skip"` si el preloader no debe mostrarse.
 */
const PRELOADER_BOOT = `document.documentElement.dataset.hard="1";try{if(sessionStorage.getItem(${JSON.stringify(PRELOADER_STORAGE_KEY)})||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.preloader="skip"}catch(e){}`;

const NOSCRIPT_CSS =
  "[data-preloader-overlay]{display:none!important}[data-page]{animation:none!important}.reveal{opacity:1!important;transform:none!important}";

/**
 * Layout por idioma. Orden de capas:
 * fondo animado (fixed, z -1) → navbar (fixed) → `<main>` con Container →
 * footer. El cursor custom y el skip-link se montan al mismo nivel.
 *
 * `<main>` ya aporta `Container` (ancho máx. y padding): las páginas no deben
 * volver a envolver su contenido en otro Container.
 */
export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "common" });

  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Decide antes de pintar si el preloader se omite (sesión vista o reduced motion). */}
        <script dangerouslySetInnerHTML={{ __html: PRELOADER_BOOT }} />
        {/* Sin JS no hay preloader ni espera de la animación de página. */}
        <noscript>
          <style>{NOSCRIPT_CSS}</style>
        </noscript>
      </head>
      <body className="min-h-dvh font-body text-fg-primary antialiased">
        <NextIntlClientProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-md focus:bg-bg-elevated focus:px-4 focus:py-2"
          >
            {t("skipToContent")}
          </a>

          <MotionProvider>
          <SmoothScroll>
            <AnimatedBackground />
            <LazyEffects />
            <Navbar />
            <Container
              as="main"
              id="main"
              className="min-h-dvh pt-[var(--navbar-height)]"
            >
              {children}
            </Container>
            <Footer />
          </SmoothScroll>
          </MotionProvider>
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
