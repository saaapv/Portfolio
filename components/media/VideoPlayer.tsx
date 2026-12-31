"use client";

import Image from "next/image";
import { Maximize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/** Props de {@link VideoPlayer}. */
export interface VideoPlayerProps {
  /** Ruta del video (mp4 en /public). */
  src: string;
  /** Imagen de portada. */
  poster?: string;
  /** Nombre accesible del video (de i18n). */
  title: string;
  /**
   * Modo lanzador: muestra solo la portada con el botón play grande y, al
   * activarse, llama a este callback (p. ej. abrir un modal) en vez de reproducir.
   */
  onActivate?: () => void;
  /**
   * Reproduce solo. Inline (showreel) se combina con `muted` y `loop`: los
   * navegadores solo permiten autoplay sin sonido. Se pausa al salir de la
   * pantalla y se reanuda al volver, salvo que la persona lo haya pausado.
   */
  autoPlay?: boolean;
  /** Empieza sin sonido (obligatorio para el autoplay inline). */
  muted?: boolean;
  /** Repite el video al terminar. */
  loop?: boolean;
  /** Precarga la portada (usar solo si está sobre el pliegue: mejora el LCP). */
  posterPriority?: boolean;
  className?: string;
}

/** `75` → `"1:15"`. */
function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/** Botón play circular grande con el gradiente firma. */
function BigPlay() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-20 items-center justify-center rounded-full bg-grad-dual text-bg-base shadow-[0_0_60px_-10px_var(--accent-artist)] transition-transform duration-300 group-hover:scale-110 sm:size-24"
    >
      <Play aria-hidden="true" className="ml-1 size-9 fill-current sm:size-10" />
    </span>
  );
}

/**
 * Reproductor de video con portada, botón play grande y control de sonido.
 *
 * - Con `onActivate` actúa como lanzador (portada + play grande).
 * - Sin él reproduce: barra con play/pausa, posición, tiempo y mute.
 * Usa `<video>` nativo (sin dependencias) y etiquetas de i18n (`player.*`).
 *
 * @example
 * <VideoPlayer src="/videos/showreel.mp4" poster="/images/showreel-poster.svg" title="Showreel 2026" />
 */
export function VideoPlayer({
  src,
  poster,
  title,
  onActivate,
  autoPlay = false,
  muted: startMuted = false,
  loop = false,
  posterPriority = false,
  className,
}: VideoPlayerProps) {
  const t = useTranslations("player");
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  /** `true` si la persona pausó a mano: el autoplay no debe reanudar. */
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(startMuted);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const el = videoRef.current;
    if (!autoPlay || !el) return;
    // `muted` como propiedad (React no siempre lo refleja en el atributo).
    el.muted = startMuted;
    const play = () => el.play().catch(() => setPlaying(false));
    if (typeof IntersectionObserver === "undefined") {
      play();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPaused.current) play();
        } else if (!el.paused) {
          el.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [autoPlay, startMuted]);

  if (onActivate) {
    return (
      <button
        type="button"
        onClick={onActivate}
        aria-label={`${t("play")}: ${title}`}
        className={cn(
          "group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border border-border bg-bg-elevated",
          className,
        )}
      >
        {poster && (
          <Image
            src={poster}
            alt=""
            fill
            preload={posterPriority}
            sizes="(min-width: 1280px) 1200px, 94vw"
            className="object-cover"
          />
        )}
        <span className="relative z-10 flex items-center justify-center">
          <BigPlay />
        </span>
      </button>
    );
  }

  const toggle = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      userPaused.current = false;
      el.play().catch(() => setPlaying(false));
    } else {
      userPaused.current = true;
      el.pause();
    }
  };

  const fullscreen = () => {
    const box = containerRef.current;
    if (!box) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void box.requestFullscreen?.().catch(() => {});
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "group relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-black",
        className,
      )}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={title}
        playsInline
        muted={startMuted}
        loop={loop}
        preload="metadata"
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        className="size-full object-contain"
      />

      {!playing && (
        <button
          type="button"
          onClick={toggle}
          aria-label={t("play")}
          className="absolute inset-0 flex items-center justify-center"
        >
          <BigPlay />
        </button>
      )}

      <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-8">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? t("pause") : t("play")}
          className="inline-flex size-10 items-center justify-center rounded-full text-white hover:bg-white/15"
        >
          {playing ? <Pause aria-hidden="true" className="size-5" /> : <Play aria-hidden="true" className="size-5" />}
        </button>
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={time}
          aria-label={t("seek")}
          onChange={(e) => {
            const el = videoRef.current;
            if (el) el.currentTime = Number(e.target.value);
          }}
          className="h-1 flex-1 cursor-pointer accent-[var(--accent-engineer)]"
        />
        <span className="font-mono text-xs tabular-nums text-white/80">
          {formatTime(time)} / {formatTime(duration)}
        </span>
        <button
          type="button"
          onClick={() => {
            const el = videoRef.current;
            if (el) el.muted = !el.muted;
          }}
          aria-label={muted ? t("unmute") : t("mute")}
          aria-pressed={muted}
          className="inline-flex size-10 items-center justify-center rounded-full text-white hover:bg-white/15"
        >
          {muted ? <VolumeX aria-hidden="true" className="size-5" /> : <Volume2 aria-hidden="true" className="size-5" />}
        </button>
        <button
          type="button"
          onClick={fullscreen}
          aria-label={t("fullscreen")}
          className="inline-flex size-10 items-center justify-center rounded-full text-white hover:bg-white/15"
        >
          <Maximize aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}
