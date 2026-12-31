"use client";

import { AnimatePresence, m } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

import { VideoPlayer } from "@/components/media/VideoPlayer";
import { useFocusTrap } from "@/lib/use-focus-trap";

const subscribe = () => () => {};

/** Props de {@link VideoModal}. */
export interface VideoModalProps {
  open: boolean;
  onClose: () => void;
  src: string;
  poster?: string;
  /** Nombre accesible del diálogo y del video (de i18n). */
  title: string;
}

/**
 * Modal a pantalla completa con el video (autoplay tras el clic del usuario).
 *
 * - Portal a `document.body`: así ningún ancestro con `filter`/`transform`
 *   (p. ej. un reveal on scroll) atrapa el `position: fixed`.
 * - Focus trap (`useFocusTrap`), Escape cierra, clic en el fondo cierra y el
 *   foco vuelve al botón que lo abrió.
 * - Bloquea el scroll del fondo mientras está abierto (`data-lenis-prevent`
 *   evita que Lenis siga moviendo la página).
 *
 * @example
 * <VideoModal open={open} onClose={() => setOpen(false)} src="/videos/video-01.mp4"
 *   poster="/images/art/video-01.webp" title="Video 01" />
 */
export function VideoModal({ open, onClose, src, poster, title }: VideoModalProps) {
  const t = useTranslations("common");
  const reduceMotion = usePrefersReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  useFocusTrap(panelRef, open, onClose);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
    };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <m.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          data-lenis-prevent
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.25 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={t("close")}
            className="absolute right-4 top-4 z-10 inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white hover:bg-white/15 sm:right-6 sm:top-6"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
          <m.div
            className="w-full max-w-6xl"
            initial={reduceMotion ? false : { scale: 0.94, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={reduceMotion ? undefined : { scale: 0.96, y: 8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <VideoPlayer src={src} poster={poster} title={title} autoPlay />
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
