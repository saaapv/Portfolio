import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/seo";

/** `/robots.txt`: todo el sitio es indexable salvo la API; apunta al sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
