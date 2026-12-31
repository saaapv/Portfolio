"use client";

import { AnimatePresence, m } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { CvDownloadButton } from "@/components/ui/CvDownloadButton";
import { navItems } from "@/content/data/site";
import { Link } from "@/lib/i18n";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  /** Ruta actual sin prefijo de idioma, para marcar el enlace activo. */
  pathname: string;
  /** `id` del diálogo (lo referencia `aria-controls` del botón hamburguesa). */
  id: string;
}

/**
 * Menú fullscreen para mobile/tablet: slide-in desde la derecha, links con
 * stagger, focus trap, Escape para cerrar y bloqueo del scroll de fondo.
 *
 * @param props.open - Si el menú está abierto.
 * @param props.onClose - Se llama al cerrar (Escape, enlace o botón).
 * @param props.pathname - Ruta actual sin prefijo de idioma.
 * @param props.id - `id` del diálogo (lo usa `aria-controls`).
 *
 * @example
 * <MobileMenu open={open} onClose={() => setOpen(false)} pathname="/about" id="mobile-menu" />
 */
export function MobileMenu({ open, onClose, pathname, id }: MobileMenuProps) {
  const t = useTranslations("nav");
  const reduceMotion = usePrefersReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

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

  const list = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.07, delayChildren: 0.15 },
    },
  };
  const item = {
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, x: 32 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
  };

  return (
    <AnimatePresence>
      {open && (
        <m.div
          ref={panelRef}
          id={id}
          role="dialog"
          aria-modal="true"
          aria-label={t("menu")}
          data-lenis-prevent
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-bg-base/95 px-5 pb-10 pt-4 backdrop-blur-2xl"
          initial={{ x: reduceMotion ? 0 : "100%", opacity: reduceMotion ? 0 : 1 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: reduceMotion ? 0 : "100%", opacity: reduceMotion ? 0 : 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex h-14 items-center justify-end">
            <button
              type="button"
              onClick={onClose}
              aria-label={t("closeMenu")}
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface text-fg-primary"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>

          <m.nav
            aria-label={t("label")}
            className="mt-6 flex-1"
            variants={list}
            initial="hidden"
            animate="visible"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map(({ key, href }) => {
                const active =
                  href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <m.li key={key} variants={item}>
                    <Link
                      href={href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block rounded-xl px-2 py-3 font-display text-4xl font-semibold tracking-tight transition-colors",
                        active
                          ? "bg-grad-dual bg-clip-text text-transparent"
                          : "text-fg-primary hover:text-accent-engineer",
                      )}
                    >
                      {t(key)}
                    </Link>
                  </m.li>
                );
              })}
            </ul>
          </m.nav>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border pt-6">
            <LanguageToggle />
            <CvDownloadButton variant="primary" size="md" />
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
