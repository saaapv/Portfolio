"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState } from "react";

import type { GalleryLightboxLabels } from "@/components/media/GalleryLightbox";
import { cn } from "@/lib/utils";

const GalleryLightbox = dynamic(() => import("@/components/media/GalleryLightbox"), {
  ssr: false,
});

/** Una pieza de la galería, con textos ya traducidos. */
export interface GalleryItem {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Nombre accesible del botón que abre la pieza. */
  openLabel: string;
  /** Título del subtítulo en el lightbox. */
  title?: string;
  /** Metadatos del subtítulo (estilo, zona, tamaño…). */
  description?: string;
}

/** Props de {@link ImageGallery}. */
export interface ImageGalleryProps {
  items: readonly GalleryItem[];
  labels: GalleryLightboxLabels;
  /** Muestra título/descripción debajo de cada miniatura. */
  showCaptions?: boolean;
  /** Acento del anillo de foco/hover. */
  accent?: "engineer" | "artist";
  className?: string;
}

/**
 * Galería masonry (columnas CSS) con lightbox. Cada miniatura es un `<button>`
 * (Enter/Espacio abren la pieza); dentro del lightbox ← → navegan y Esc cierra.
 * `next/image` recibe las dimensiones reales, así que no hay layout shift.
 *
 * @example
 * <ImageGallery accent="artist" showCaptions labels={lightboxLabels} items={[{
 *   id: "t1", src: "/images/art/tattoo-01.webp", width: 720, height: 960,
 *   alt: "Tatuaje fineline en antebrazo", openLabel: "Ampliar Tatuaje 01", title: "Tatuaje 01",
 * }]} />
 */
export function ImageGallery({
  items,
  labels,
  showCaptions = false,
  accent = "artist",
  className,
}: ImageGalleryProps) {
  const [index, setIndex] = useState(-1);
  /** Miniatura que abrió el lightbox: recibe el foco al cerrar. */
  const triggerRef = useRef<HTMLElement | null>(null);
  const ring =
    accent === "artist"
      ? "hover:border-accent-artist/60 focus-visible:outline-accent-artist"
      : "hover:border-accent-engineer/60 focus-visible:outline-accent-engineer";

  return (
    <>
      <ul className={cn("columns-1 gap-4 sm:columns-2 lg:columns-3", className)}>
        {items.map((item, i) => (
          <li key={item.id} className="mb-4 break-inside-avoid">
            <button
              type="button"
              aria-label={showCaptions && item.description ? `${item.description}: ${item.openLabel}` : item.openLabel}
              aria-haspopup="dialog"
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setIndex(i);
              }}
              className={cn(
                "group relative block w-full overflow-hidden rounded-xl border border-border bg-surface text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
                ring,
              )}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw"
                className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              {showCaptions && item.description && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg-base/95 via-bg-base/90 to-transparent p-3 pt-8 font-mono text-xs text-fg-primary">
                  {item.description}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
      {index >= 0 && (
        <GalleryLightbox
          items={items}
          index={index}
          onClose={() => {
            setIndex(-1);
            // Tras el cierre (el lightbox desmonta su foco) devolvemos el foco al disparador.
            setTimeout(() => triggerRef.current?.focus(), 0);
          }}
          labels={labels}
        />
      )}
    </>
  );
}
