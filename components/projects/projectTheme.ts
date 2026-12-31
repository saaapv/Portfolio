import type { ProjectCategory } from "@/content/data/projects";

/** Tema visual de una página de proyecto según su categoría. */
export interface ProjectTheme {
  /** Tono del `PageHero`. */
  tone: "engineer" | "artist" | "neutral";
  /** Familia tipográfica de los títulos de sección. */
  heading: string;
  /** Color de acento para textos/iconos. */
  accentText: string;
  /** Borde de acento de las tarjetas de sección. */
  accentBorder: string;
  /** Variante del `Badge` de stack. */
  badge: "engineer" | "artist" | "outline";
  /** Variante de acento de la galería. */
  gallery: "engineer" | "artist";
}

/** Dev → Space Grotesk + cyan; Arte → Fraunces cursiva + coral; Mixto → dual. */
export const projectThemes: Record<ProjectCategory, ProjectTheme> = {
  dev: {
    tone: "engineer",
    heading: "font-display",
    accentText: "text-accent-engineer",
    accentBorder: "border-accent-engineer/30",
    badge: "engineer",
    gallery: "engineer",
  },
  art: {
    tone: "artist",
    heading: "font-accent italic",
    accentText: "text-accent-artist",
    accentBorder: "border-accent-artist/30",
    badge: "artist",
    gallery: "artist",
  },
  mixed: {
    tone: "neutral",
    heading: "font-display",
    accentText: "text-accent-engineer",
    accentBorder: "border-white/15",
    badge: "outline",
    gallery: "artist",
  },
};
