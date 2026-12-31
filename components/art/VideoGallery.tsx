"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

import { VideoModal } from "@/components/media/VideoModal";
import { Badge } from "@/components/ui/Badge";

/** Pieza de video con textos ya traducidos. */
export interface VideoGalleryItem {
  id: string;
  poster: string;
  width: number;
  height: number;
  /** Video completo para el modal. */
  src: string;
  /** Preview mudo para el hover (opcional). */
  preview?: string;
  categoryLabel: string;
  playLabel: string;
  dialogLabel: string;
}

function VideoTile({ item, onOpen }: { item: VideoGalleryItem; onOpen: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };
  const stop = () => {
    const el = ref.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
    setPlaying(false);
  };

  return (
    <button
      type="button"
      aria-label={`${item.categoryLabel}: ${item.playLabel}`}
      aria-haspopup="dialog"
      onClick={onOpen}
      onPointerEnter={start}
      onPointerLeave={stop}
      onFocus={start}
      onBlur={stop}
      className="group relative block w-full overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent-artist/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-artist"
    >
      <Image
        src={item.poster}
        alt=""
        width={item.width}
        height={item.height}
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw"
        className="h-auto w-full"
      />
      {item.preview && (
        <video
          ref={ref}
          src={item.preview}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${playing ? "opacity-100" : "opacity-0"}`}
        />
      )}
      <Badge variant="artist" className="absolute left-3 top-3 bg-bg-base">
        {item.categoryLabel}
      </Badge>
      <span
        aria-hidden="true"
        className="absolute bottom-3 right-3 flex size-11 items-center justify-center rounded-full bg-accent-artist text-bg-base transition-transform group-hover:scale-110"
      >
        <Play className="size-5 translate-x-px fill-current" />
      </span>
    </button>
  );
}

/**
 * Galería de video masonry. Hover o foco → preview mudo en bucle (si la pieza
 * lo tiene y no hay reduced motion); clic/Enter → modal con el video completo.
 *
 * @param props.items - Videos ya traducidos (ver `VideoGalleryItem`).
 *
 * @example
 * <VideoGallery items={[{
 *   id: "v1", poster: "/images/art/video-01.webp", width: 960, height: 540,
 *   src: "/videos/video-01.mp4", categoryLabel: "Edición", playLabel: "Reproducir", dialogLabel: "Video 01",
 * }]} />
 */
export function VideoGallery({ items }: { items: readonly VideoGalleryItem[] }) {
  const [open, setOpen] = useState<VideoGalleryItem | null>(null);

  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((item) => (
          <li key={item.id} className="mb-4 break-inside-avoid">
            <VideoTile item={item} onOpen={() => setOpen(item)} />
          </li>
        ))}
      </ul>
      <VideoModal
        open={open !== null}
        onClose={() => setOpen(null)}
        src={open?.src ?? ""}
        poster={open?.poster}
        title={open?.dialogLabel ?? ""}
      />
    </>
  );
}
