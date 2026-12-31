import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";

import { getProject } from "@/content/data/projects";
import { isLocale, type Locale } from "@/lib/i18n";
import { pick } from "@/lib/localized";
import { fitDescription, OG_SIZE, siteUrl } from "@/lib/seo";

const SECTIONS = ["about", "tech", "art", "experience", "projects", "contact"] as const;
type Section = (typeof SECTIONS)[number];
const isSection = (v: string): v is Section => (SECTIONS as readonly string[]).includes(v);

/** Resuelve el texto de la imagen desde las traducciones: nunca desde parámetros libres. */
async function resolveCopy(locale: Locale, page: string, slug: string | null) {
  const hero = await getTranslations({ locale, namespace: "hero" });
  const name = hero("name");

  if (page === "project" && slug) {
    const project = getProject(slug);
    if (!project) return null;
    return {
      eyebrow: name,
      title: pick(locale, project.title, project.title_en),
      text: fitDescription(pick(locale, project.description_es, project.description_en), 120),
    };
  }
  if (isSection(page)) {
    const t = await getTranslations({ locale, namespace: `seo.${page}` });
    return { eyebrow: name, title: t("title"), text: fitDescription(t("description"), 120) };
  }
  if (page === "home") {
    return { eyebrow: hero("eyebrow"), title: name, text: hero("bio") };
  }
  return null;
}

/**
 * Imagen Open Graph (1200×630) por página e idioma: `/og?locale=es&page=about`
 * o `/og?locale=en&page=project&slug=wifi-audit`. Los textos salen de
 * `messages/` y `content/data`, así nadie puede fabricar imágenes con texto libre.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get("locale") ?? "";
  const page = searchParams.get("page") ?? "home";
  if (!isLocale(locale)) return new Response("Bad request", { status: 400 });

  const copy = await resolveCopy(locale, page, searchParams.get("slug"));
  if (!copy) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#f5f5f7",
          background: "linear-gradient(135deg, #0a0a12 0%, #10122a 55%, #2a1220 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, color: "#67e8f9" }}>
          <div style={{ width: 56, height: 6, borderRadius: 3, background: "#22d3ee" }} />
          <div style={{ width: 28, height: 6, borderRadius: 3, background: "#fb7185" }} />
          <span style={{ marginLeft: 8 }}>{copy.eyebrow}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            {copy.title}
          </div>
          <div style={{ fontSize: 34, lineHeight: 1.35, color: "#c4c7d4", maxWidth: 960 }}>
            {copy.text}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#fda4af" }}>
          <span>{new URL(siteUrl).host}</span>
          <span>{locale.toUpperCase()}</span>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
