import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { locales, type Locale } from "@/lib/i18n";

/** URL pública del sitio (sin slash final). Configurable vía `NEXT_PUBLIC_SITE_URL`. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

/** Mapea cada locale a su código OpenGraph (`og:locale`). */
const ogLocale: Record<Locale, string> = {
  es: "es_CO",
  en: "en_US",
};

/** Opciones de {@link buildMetadata}. */
export interface BuildMetadataOptions {
  /** Locale activo. */
  locale: Locale;
  /** Ruta de la página sin prefijo de idioma (p. ej. `"/projects/wifi-audit"`). Vacía = home. */
  page?: string;
  /** Título de la página (usa el template `%s · Santiago Pantoja`). Sin él, el del sitio. */
  title?: string;
  /** Descripción de la página. Sin ella, la del sitio. */
  description?: string;
  /** Imagen Open Graph/Twitter. Por defecto la generada en `/og` para esta página. */
  image?: string;
}

/** Tamaño estándar de las imágenes Open Graph generadas. */
export const OG_SIZE = { width: 1200, height: 630 } as const;

/** URL relativa de la imagen OG dinámica (`app/og/route.tsx`) de una página. */
export function ogImageUrl(locale: Locale, page = ""): string {
  const [, section = "home", slug] = page.split("/");
  const qs = new URLSearchParams({ locale, page: slug ? "project" : section });
  if (slug) qs.set("slug", slug);
  return `/og?${qs.toString()}`;
}

/**
 * Ajusta un texto a una meta description de 150–160 caracteres: corta en el
 * último espacio antes de 159 y añade «…». Si el texto ya cabe, lo devuelve igual.
 */
export function fitDescription(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[.,;:]$/, "")}…`;
}

/**
 * Metadata SEO de cualquier página: title/description, canonical, hreflang
 * (`es`, `en` y `x-default` → español), Open Graph y Twitter.
 *
 * Sin `title`/`description` devuelve los del sitio (layout y home); con ellos,
 * los propios de la página. Los alternates apuntan a la MISMA página en cada
 * idioma, con prefijo siempre (`/es/...`, `/en/...`).
 *
 * @example
 * return buildMetadata({ locale, page: "/about", title: t("title"), description: t("description") });
 */
export async function buildMetadata({
  locale,
  page = "",
  title,
  description,
  image,
}: BuildMetadataOptions): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "metadata" });
  const siteTitle = t("title");
  const pageTitle = title ?? siteTitle;
  const pageDescription = description ?? t("description");
  const url = `/${locale}${page}`;
  const imageUrl = image ?? ogImageUrl(locale, page);
  const images = [{ url: imageUrl, ...OG_SIZE, alt: pageTitle }];

  return {
    metadataBase: new URL(siteUrl),
    title: title ? title : { default: siteTitle, template: t("titleTemplate") },
    description: pageDescription,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}${page}`])),
        "x-default": `/${locales[0]}${page}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: t("siteName"),
      title: pageTitle,
      description: pageDescription,
      url,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [{ url: imageUrl, alt: pageTitle }],
    },
  };
}
