"use client";

import { AnimatePresence, m } from "framer-motion";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

import { useFocusTrap } from "@/lib/use-focus-trap";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const subscribe = () => () => {};

/** Props de {@link VimeoModal}. */
export interface VimeoModalProps {
  open: boolean;
  onClose: () => void;
  /** URL del reproductor (`vimeoEmbedUrl(…, true)`). */
  embedUrl: string;
  /** Nombre accesible del diálogo y del video. */
  title: string;
}

/**
 * Ventana (modal) con un video de Vimeo. Igual que `VideoModal`: portal a
 * `document.body`, focus trap, Escape o clic en el fondo cierran, y el foco
 * vuelve al botón que la abrió.
 *
 * @example
 * <VimeoModal open={open} onClose={() => setOpen(false)} embedUrl={vimeoEmbedUrl("1006823245", undefined, true)!} title="Mi video" />
 */
export function VimeoModal({ open, onClose, embedUrl, title }: VimeoModalProps) {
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
          <div className="aspect-video w-full max-w-6xl overflow-hidden rounded-2xl bg-black">
            <iframe
              src={embedUrl}
              title={title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="size-full border-0"
            />
          </div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
