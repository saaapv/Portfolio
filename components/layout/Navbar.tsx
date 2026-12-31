"use client";

import { m, useMotionValueEvent, useScroll } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";

import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { CvDownloadButton } from "@/components/ui/CvDownloadButton";
import { navItems } from "@/content/data/site";
import { Link, usePathname } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Scroll (px) a partir del cual la barra puede ocultarse. */
const HIDE_AFTER = 120;

/**
 * Barra de navegación fija con efecto glass (backdrop-blur).
 *
 * - Se oculta al hacer scroll hacia abajo y reaparece al subir o al recibir foco.
 * - Desktop (≥1280px): links + toggle ES/EN + botón de CV.
 * - Menor: botón hamburguesa que abre `MobileMenu` (fullscreen).
 *
 * @example
 * <Navbar /> // en app/[locale]/layout.tsx; incluye LanguageToggle y MobileMenu
 */
export function Navbar() {
  const t = useTranslations("nav");
  const tm = useTranslations("metadata");
  const pathname = usePathname();
  const reduceMotion = usePrefersReducedMotion();
  const menuId = useId();
  const { scrollY } = useScroll();

  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 12);
    if (menuOpen) return;
    if (latest > previous && latest > HIDE_AFTER) setHidden(true);
    else if (latest < previous) setHidden(false);
  });

  return (
    <>
      <m.header
        animate={{ y: hidden ? "-100%" : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
        onFocusCapture={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300",
          scrolled
            ? "border-border bg-bg-base/70"
            : "border-transparent bg-bg-base/30",
        )}
      >
        <div className="mx-auto flex h-[var(--navbar-height)] w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8 xl:px-10">
          <Link
            href="/"
            className="font-display text-lg font-bold tracking-tight"
          >
            <span className="bg-grad-dual bg-clip-text text-transparent">
              {tm("siteName")}
            </span>
          </Link>

          <nav aria-label={t("label")} className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {navItems.map(({ key, href }) => {
                const active =
                  href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <li key={key}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex h-10 items-center rounded-full px-4 font-display text-sm font-medium transition-colors",
                        // Subrayado animado (solo transform): crece desde la izquierda.
                        "after:absolute after:inset-x-4 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:rounded-full after:bg-grad-dual after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none",
                        active
                          ? "bg-white/10 text-fg-primary"
                          : "text-fg-secondary hover:text-fg-primary",
                      )}
                    >
                      {t(key)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 xl:flex">
              <LanguageToggle />
              <CvDownloadButton />
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t("openMenu")}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? menuId : undefined}
              aria-haspopup="dialog"
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface text-fg-primary xl:hidden"
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </m.header>

      <MobileMenu
        id={menuId}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
