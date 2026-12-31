import { getTranslations } from "next-intl/server";

import type { VideoGalleryItem } from "@/components/art/VideoGallery";
import type { GalleryItem } from "@/components/media/ImageGallery";
import { getArtPieces, type ArtPiece, type ArtTag } from "@/content/data/artGallery";
import type { Locale } from "@/lib/i18n";
import { pick } from "@/lib/localized";
import { getImageSizeOr } from "@/lib/media";

/** Prepara (traducido) los datos de las tres galerías de `/art`. */
export async function getArtGalleries(locale: Locale) {
  const [t, lb] = await Promise.all([
    getTranslations({ locale, namespace: "art" }),
    getTranslations({ locale, namespace: "art.lightbox" }),
  ]);

  const title = (p: ArtPiece) => pick(locale, p.title, p.title_en);
  const description = (p: ArtPiece) => pick(locale, p.description_es, p.description_en);
  // Etiqueta conocida → se traduce con `art.tags.<tag>`; cualquier otra se muestra tal cual.
  const tagLabel = (tag: ArtTag) => {
    const key = `tags.${tag}` as "tags.fineline"; // clave dinámica: se valida con `t.has`
    return t.has(key) ? t(key) : tag;
  };
  const tags = (p: ArtPiece) => p.tags.map(tagLabel);
  /** Tamaño: el escrito en el dato o, si falta, el real del archivo. */
  const size = (p: ArtPiece) => {
    const real = p.media.width && p.media.height ? null : getImageSizeOr(p.media.src, { width: 960, height: 720 });
    return { width: p.media.width ?? real?.width ?? 960, height: p.media.height ?? real?.height ?? 720 };
  };

  const videoItems: VideoGalleryItem[] = getArtPieces("video").map((p) => ({
    id: p.id,
    poster: p.media.src,
    ...size(p),
    src: p.media.video ?? "",
    preview: p.media.preview,
    categoryLabel: tags(p).join(" · "),
    playLabel: t("videos.play", { title: title(p) }),
    dialogLabel: title(p),
  }));

  const tattooItems: GalleryItem[] = getArtPieces("tattoo").map((p) => ({
    id: p.id,
    src: p.media.src,
    ...size(p),
    alt: `${title(p)}: ${description(p)}`,
    openLabel: t("open", { title: title(p) }),
    title: title(p),
    description: [...tags(p), p.sizeCm ? `${p.sizeCm} cm` : null, p.year].filter(Boolean).join(" · "),
  }));

  const designItems: GalleryItem[] = getArtPieces("design", "photo").map((p) => ({
    id: p.id,
    src: p.media.src,
    ...size(p),
    alt: `${title(p)}: ${description(p)}`,
    openLabel: t("open", { title: title(p) }),
    title: title(p),
    description: description(p),
  }));

  const labels = { close: lb("close"), next: lb("next"), previous: lb("previous"), label: lb("label") };
  return { videoItems, tattooItems, designItems, labels };
}
