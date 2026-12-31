import Image from "next/image";

import { profilePhoto } from "@/content/data/site";
import { getImageSizeOr } from "@/lib/media";

/** Props de {@link AboutPhoto}. */
export interface AboutPhotoProps {
  alt: string;
  /** Nota visible mientras la foto sea un placeholder (vacía si ya es real). */
  note?: string;
}

/**
 * Retrato con marco dual: un anillo cyan→coral que gira lentamente (CSS puro,
 * se detiene con `prefers-reduced-motion`) alrededor de la foto circular.
 * La ruta de la foto se edita en `content/data/site.ts` → `profilePhoto`
 * (JPEG, PNG, WebP o AVIF; el ancho y alto se leen del archivo).
 *
 * @example
 * <AboutPhoto alt={t("photoAlt")} note={t("photoNote")} />
 */
export function AboutPhoto({ alt, note }: AboutPhotoProps) {
  const { width, height } = getImageSizeOr(profilePhoto.src, { width: 800, height: 800 });
  return (
    <figure className="mx-auto w-full max-w-sm">
      <div className="relative aspect-square">
        <div
          aria-hidden="true"
          className="absolute -inset-1.5 animate-[spin_14s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,#38bdf8,#fb7185,#38bdf8)] motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="absolute -inset-1.5 rounded-full bg-[conic-gradient(from_0deg,#38bdf8,#fb7185,#38bdf8)] opacity-40 blur-2xl"
        />
        <div className="absolute inset-0 overflow-hidden rounded-full border-4 border-bg-base bg-bg-elevated">
          <Image
            src={profilePhoto.src}
            alt={alt}
            width={width}
            height={height}
            preload
            sizes="(min-width: 640px) 384px, 80vw"
            className="size-full object-cover"
          />
        </div>
      </div>
      {note?.trim() && (
        <figcaption className="mt-4 text-center font-mono text-xs text-fg-secondary">{note}</figcaption>
      )}
    </figure>
  );
}
