import { ChevronDown, MapPin } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { SplitText } from "@/components/animations/SplitText";
import { HeroPhoto } from "@/components/sections/HeroPhoto";
import { RotatingRoles } from "@/components/sections/RotatingRoles";
import { Button } from "@/components/ui/Button";
import { CvDownloadButton } from "@/components/ui/CvDownloadButton";
import { heroRoles } from "@/content/data/profile";
import { profilePhoto } from "@/content/data/site";
import { pickText } from "@/lib/localized";

/** Parámetros de SplitText del título (s), usados para sincronizar los roles. */
const TITLE_STAGGER = 0.03;
const TITLE_DURATION = 0.6;


/**
 * Hero de la home: foto de perfil (si `profilePhoto.showOnHome`), nombre con
 * SplitText (letra por letra, 30ms), roles
 * rotativos, bio corta, CTAs (ver trabajo → #dual · descargar CV) e
 * indicador de scroll. Detrás: grid blueprint sobre el fondo global.
 * Server Component (los fragmentos animados son clientes).
 *
 * @example
 * <Hero /> // primera sección de la home
 */
export function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();
  // Roles de `content/data/profile.ts → heroRoles`, en el orden en que rotan.
  const roles = heroRoles.map((role) => pickText(locale, role));
  // El título tarda (letras × stagger + duración) en completarse: los roles esperan.
  const TITLE_MS = Math.round((t("name").length * TITLE_STAGGER + TITLE_DURATION) * 1000);

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100dvh-var(--navbar-height))] flex-col justify-center py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2"
      />

      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
        {profilePhoto.showOnHome && (
          <HeroPhoto
            alt={t("photoAlt")}
            className="mx-auto w-52 sm:w-72 lg:order-last lg:w-[420px]"
          />
        )}

        <div>
          <p className="mb-5 inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-accent-engineer">
            <MapPin aria-hidden="true" className="size-4" />
            {t("eyebrow")}
          </p>

          <SplitText
            as="h1"
            id="hero-title"
            by="chars"
            stagger={TITLE_STAGGER}
            duration={TITLE_DURATION}
            text={t("name")}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl"
          />

          <RotatingRoles
            roles={roles}
            label={t("rolesLabel")}
            startDelayMs={TITLE_MS}
            className="mt-5"
          />

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-secondary">
            {t("bio")}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#dual">{t("ctaWork")}</a>
            </Button>
            <CvDownloadButton variant="secondary" size="lg" />
          </div>
        </div>
      </div>

      <a
        href="#dual"
        aria-label={t("scroll")}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center text-fg-secondary transition-colors hover:text-fg-primary sm:flex"
      >
        <span
          aria-hidden="true"
          className="relative flex h-10 w-6 justify-center rounded-full border border-white/25"
        >
          <span className="mt-2 h-2 w-1 animate-bounce rounded-full bg-accent-engineer" />
        </span>
        <ChevronDown aria-hidden="true" className="mt-1 size-4 animate-bounce" />
      </a>
    </section>
  );
}
