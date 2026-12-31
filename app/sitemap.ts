import type { MetadataRoute } from "next";

import { projects } from "@/content/data/projects";
import { locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/seo";

/** Rutas estáticas (sin prefijo de idioma) y su prioridad. */
const STATIC_PAGES: ReadonlyArray<{ path: string; priority: number }> = [
  { path: "", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/tech", priority: 0.8 },
  { path: "/art", priority: 0.8 },
  { path: "/experience", priority: 0.7 },
  { path: "/projects", priority: 0.9 },
  { path: "/contact", priority: 0.6 },
];

/**
 * `/sitemap.xml` automático: cada página × idioma, con `alternates` hreflang
 * hacia su versión en el otro idioma. Los proyectos salen de
 * `content/data/projects.ts`, así que un proyecto nuevo aparece solo.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...STATIC_PAGES,
    ...projects.map(({ slug }) => ({ path: `/projects/${slug}`, priority: 0.7 })),
  ];

  return paths.flatMap(({ path, priority }) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${siteUrl}/${l}${path}`]),
        ),
      },
    })),
  );
}
