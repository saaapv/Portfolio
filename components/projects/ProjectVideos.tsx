"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

import { VideoModal } from "@/components/media/VideoModal";
import { VimeoModal } from "@/components/media/VimeoModal";
import type { ProjectVideo } from "@/content/data/videos";
import { pick } from "@/lib/localized";
import { vimeoEmbedUrl } from "@/lib/vimeo";

/** Video ya resuelto: de Vimeo (`embedUrl`) o mp4 propio (`file`). Los de link no válido se descartan. */
interface ResolvedVideo {
  title: string;
  embedUrl?: string;
  file?: string;
  poster?: string;
}

function resolve(videos: readonly ProjectVideo[], locale: string): ResolvedVideo[] {
  return videos.flatMap<ResolvedVideo>((video) => {
    const title = pick(locale, video.title_es, video.title_en);
    if (video.file) return [{ title, file: video.file, poster: video.poster }];
    const embedUrl = video.vimeo ? vimeoEmbedUrl(video.vimeo, video.hash, true) : null;
    return embedUrl ? [{ title, embedUrl, poster: video.poster }] : [];
  });
}

/** Ventana del video: reproductor de Vimeo o de mp4 propio. */
function VideoWindow({ video, onClose }: { video: ResolvedVideo; onClose: () => void }) {
  return video.file ? (
    <VideoModal open onClose={onClose} src={video.file} poster={video.poster} title={video.title} />
  ) : (
    <VimeoModal open onClose={onClose} embedUrl={video.embedUrl ?? ""} title={video.title} />
  );
}

/** Portada: imagen local (optimizada) o miniatura remota de Vimeo (`<img>` normal). */
function Poster({ src, sizes }: { src: string; sizes: string }) {
  if (src.startsWith("/")) return <Image src={src} alt="" fill sizes={sizes} className="object-cover" />;
  // eslint-disable-next-line @next/next/no-img-element -- miniatura remota de Vimeo (i.vimeocdn.com)
  return <img src={src} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />;
}

/** Botón play circular grande (mismo estilo que el showreel). */
function PlayBadge() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex size-16 items-center justify-center rounded-full bg-grad-dual text-bg-base shadow-[0_0_60px_-10px_var(--accent-artist)] transition-transform duration-300 group-hover:scale-110 sm:size-20"
    >
      <Play aria-hidden="true" className="ml-1 size-8 fill-current sm:size-9" />
    </span>
  );
}

/**
 * Galería de videos: una cuadrícula de tarjetas 16:9 con la portada, el título
 * y un botón play. Al hacer clic el video (de Vimeo o mp4 propio) se abre en
 * una ventana (modal) y el reproductor solo se carga en ese momento.
 *
 * @param props.videos - Videos (ver `content/data/videos.ts`); pasa antes por
 *   `withVimeoPosters` para tener la portada de Vimeo.
 * @param props.locale - Locale activo (título del video).
 *
 * @example
 * <ProjectVideos videos={await withVimeoPosters(showcaseVideos)} locale="es" />
 */
export function ProjectVideos({ videos, locale }: { videos: readonly ProjectVideo[]; locale: string }) {
  const t = useTranslations("projects.detail");
  const items = resolve(videos, locale);
  const [active, setActive] = useState<number | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <li key={item.embedUrl ?? item.file}>
            <button
              type="button"
              onClick={(event) => {
                openerRef.current = event.currentTarget;
                setActive(i);
              }}
              aria-label={t("playVideo", { title: item.title })}
              aria-haspopup="dialog"
              className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-accent-artist/30 via-accent-artist-2/15 to-bg-elevated text-left transition-colors hover:border-accent-artist/60 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {item.poster && <Poster src={item.poster} sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 94vw" />}
              <PlayBadge />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-10 font-medium text-white">
                {item.title}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {active !== null && items[active] && (
        <VideoWindow
          video={items[active]}
          onClose={() => {
            setActive(null);
            openerRef.current?.focus();
          }}
        />
      )}
    </>
  );
}

/**
 * Lanzador del hero de un proyecto con videos: la portada con botón play que
 * abre el primer video en una ventana (modal).
 *
 * @param props.videos - Videos del proyecto (se usa el primero).
 * @param props.cover - Ruta de la portada del proyecto.
 * @param props.locale - Locale activo.
 *
 * @example
 * <ProjectVideoLauncher videos={project.videos} cover={project.media.cover} locale="es" />
 */
export function ProjectVideoLauncher({ videos, cover, locale }: { videos: readonly ProjectVideo[]; cover?: string; locale: string }) {
  const t = useTranslations("projects.detail");
  const first = resolve(videos, locale)[0];
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  if (!first) return null;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("playVideo", { title: first.title })}
        aria-haspopup="dialog"
        className="group absolute inset-0 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {cover && <Image src={cover} alt="" fill preload sizes="(min-width: 1280px) 1200px, 94vw" className="object-cover" />}
        <PlayBadge />
      </button>
      {open && (
        <VideoWindow
          video={first}
          onClose={() => {
            setOpen(false);
            buttonRef.current?.focus();
          }}
        />
      )}
    </>
  );
}
