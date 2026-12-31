import Image from "next/image";

import { profilePhoto } from "@/content/data/site";
import { getImageSizeOr } from "@/lib/media";

/**
 * Foto de perfil del Hero (inicio). Mismo marco dual que «Sobre mí»: anillo
 * cyan→coral que gira lento (se detiene con `prefers-reduced-motion`).
 * La foto sale de `content/data/site.ts → profilePhoto.src` y se precarga
 * porque está sobre el pliegue (mejora el LCP).
 *
 * @example
 * <HeroPhoto alt={t("photoAlt")} />
 */
export function HeroPhoto({ alt, className }: { alt: string; className?: string }) {
  const { width, height } = getImageSizeOr(profilePhoto.src, { width: 800, height: 800 });
  return (
    <div className={className}>
      <div className="relative aspect-square w-full">
        <div
          aria-hidden="true"
          className="absolute -inset-1.5 animate-[spin_14s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,#38bdf8,#fb7185,#38bdf8)] motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-full bg-[conic-gradient(from_0deg,#38bdf8,#fb7185,#38bdf8)] opacity-40 blur-2xl"
        />
        <div className="absolute inset-0 overflow-hidden rounded-full border-4 border-bg-base bg-bg-elevated">
          <Image
            src={profilePhoto.src}
            alt={alt}
            width={width}
            height={height}
            preload
            sizes="(min-width: 1024px) 420px, (min-width: 640px) 288px, 208px"
            className="size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
