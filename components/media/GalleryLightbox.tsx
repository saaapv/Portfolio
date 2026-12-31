"use client";

import { useEffect } from "react";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";

import type { GalleryItem } from "@/components/media/ImageGallery";

/** Anchos servidos por el optimizador de Next (coinciden con sus `deviceSizes` por defecto). */
const SLIDE_WIDTHS = [640, 1080, 1920] as const;

/**
 * Versiones optimizadas de una foto para el lightbox: una foto JPEG de celular
 * de varios MB no se descarga completa. SVG y GIF se sirven tal cual.
 */
function slideSources(item: GalleryItem) {
  if (/\.(svg|gif)$/i.test(item.src) || !item.src.startsWith("/")) return undefined;
  return SLIDE_WIDTHS.filter((w) => w <= Math.max(item.width, SLIDE_WIDTHS[0])).map((w) => ({
    src: `/_next/image?url=${encodeURIComponent(item.src)}&w=${w}&q=75`,
    width: w,
    height: Math.round((item.height / item.width) * w),
  }));
}

/** Textos del lightbox (ya traducidos). */
export interface GalleryLightboxLabels {
  close: string;
  next: string;
  previous: string;
  label: string;
}

/** Props de {@link GalleryLightbox}. */
export interface GalleryLightboxProps {
  items: readonly GalleryItem[];
  /** Índice abierto, o `-1` si está cerrado. */
  index: number;
  onClose: () => void;
  labels: GalleryLightboxLabels;
}

/**
 * Lightbox de `yet-another-react-lightbox` con subtítulos (título + metadatos).
 * Teclado integrado: ← → navegan, Esc cierra, el foco queda atrapado y vuelve
 * al disparador. Se carga bajo demanda desde `ImageGallery`.
 *
 * @example
 * <GalleryLightbox items={items} index={index} onClose={() => setIndex(-1)}
 *   labels={{ close: "Cerrar", next: "Siguiente", previous: "Anterior", label: "Galería" }} />
 */
export default function GalleryLightbox({ items, index, onClose, labels }: GalleryLightboxProps) {
  const open = index >= 0;

  // Refuerzo de teclado: si el foco cae en <body> al ciclar con Tab, Esc deja de
  // llegar al contenedor del lightbox; lo escuchamos a nivel documento y
  // devolvemos el foco al diálogo cuando se escapa.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    let active = true;
    const onFocusOut = () => {
      requestAnimationFrame(() => {
        // Si ya se cerró, no robar el foco: debe volver al disparador.
        if (!active) return;
        const root = document.querySelector<HTMLElement>(".yarl__root");
        if (root && !root.contains(document.activeElement)) {
          root.querySelector<HTMLElement>("button")?.focus();
        }
      });
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      active = false;
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, [open, onClose]);

  return (
    <Lightbox
      open={open}
      index={Math.max(index, 0)}
      close={onClose}
      plugins={[Captions]}
      captions={{ descriptionTextAlign: "center" }}
      carousel={{ finite: false, preload: 1 }}
      controller={{ closeOnBackdropClick: true }}
      labels={{ Close: labels.close, Next: labels.next, Previous: labels.previous, Lightbox: labels.label }}
      slides={items.map((item) => ({
        src: item.src,
        srcSet: slideSources(item),
        width: item.width,
        height: item.height,
        alt: item.alt,
        title: item.title,
        description: item.description,
      }))}
    />
  );
}
