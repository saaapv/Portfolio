"use client";

import { useState } from "react";

import { VideoModal } from "@/components/media/VideoModal";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/** Props de {@link ShowreelPlayer}. */
export interface ShowreelPlayerProps {
  src: string;
  poster?: string;
  /** Nombre accesible del showreel (de i18n). */
  title: string;
  /** La portada está sobre el pliegue: se precarga (LCP). */
  priority?: boolean;
  /**
   * Reproduce el video solo, en la página, sin sonido y en bucle (con
   * controles de pausa, sonido y pantalla completa). Si la persona tiene
   * activado «reducir movimiento» se respeta y se muestra la portada con play.
   * Se controla con `showreel.autoplay` en `content/data/site.ts`.
   */
  autoPlay?: boolean;
}

/**
 * Showreel en dos modos:
 * - `autoPlay`: video inline que arranca solo (mudo, en bucle) al entrar en pantalla.
 * - Sin `autoPlay`: portada (lanzador) + modal fullscreen; el foco vuelve a la portada al cerrar.
 *
 * @example
 * <ShowreelPlayer src="/videos/showreel.mp4" poster="/images/showreel-poster.jpg" title="Showreel" autoPlay />
 */
export function ShowreelPlayer({ src, poster, title, priority, autoPlay = false }: ShowreelPlayerProps) {
  const [open, setOpen] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  if (autoPlay && !reduceMotion) {
    return <VideoPlayer src={src} poster={poster} title={title} autoPlay muted loop />;
  }

  return (
    <>
      <VideoPlayer
        src={src}
        poster={poster}
        posterPriority={priority}
        title={title}
        onActivate={() => setOpen(true)}
      />
      <VideoModal
        open={open}
        onClose={() => setOpen(false)}
        src={src}
        poster={poster}
        title={title}
      />
    </>
  );
}
