"use client";

import { Code2, Palette } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { DualCard } from "@/components/sections/DualCard";
import { useDualScroll } from "@/components/sections/useDualScroll";
import { Button } from "@/components/ui/Button";
import { artistTags, engineerTags } from "@/content/data/profile";
import { pickText } from "@/lib/localized";
import { Link } from "@/lib/i18n";


/**
 * Sección #dual: dos columnas (INGENIERO / ARTISTA) que parten separadas y se
 * fusionan con el scroll (GSAP ScrollTrigger, pin + scrub). Al fusionarse
 * aparece "Un solo perfil, dos lenguajes." con gradiente dual.
 *
 * No usa `SectionWrapper reveal`: un `filter`/`transform` residual en un
 * ancestro rompería el `position: fixed` del pin. Los botones están siempre
 * en el DOM, visibles y enfocables (la animación solo los aclara).
 *
 * @example
 * <DualIdentity /> // sección con pin de GSAP: no aplicar content-visibility
 */
export function DualIdentity() {
  const t = useTranslations("dual");
  const locale = useLocale();
  const { stage, cards, engineer, artist, glow, text, cta } = useDualScroll();

  return (
    <section id="dual" aria-labelledby="dual-title" className="relative">
      <div
        ref={stage}
        className="relative isolate flex min-h-dvh flex-col items-center justify-center gap-6 py-8 sm:gap-10 sm:py-20 motion-reduce:min-h-0 motion-reduce:py-24"
      >
        <div className="relative w-full max-w-5xl">
          <div
            ref={cards}
            className="grid h-[30rem] w-full md:h-[26rem] motion-reduce:h-auto motion-reduce:gap-6 motion-reduce:md:grid-cols-2"
          >
            <DualCard
              ref={engineer}
              tone="engineer"
              icon={<Code2 aria-hidden="true" />}
              label={t("engineer.label")}
              description={t("engineer.description")}
              tags={engineerTags.map((tag) => pickText(locale, tag))}
            />
            <DualCard
              ref={artist}
              tone="artist"
              icon={<Palette aria-hidden="true" />}
              label={t("artist.label")}
              description={t("artist.description")}
              tags={artistTags.map((tag) => pickText(locale, tag))}
            />
          </div>

          <div
            ref={glow}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 m-auto size-[22rem] rounded-full bg-grad-dual opacity-0 blur-3xl motion-reduce:hidden"
          />

          <div
            ref={text}
            className="pointer-events-none absolute inset-0 grid place-items-center text-center opacity-0 motion-reduce:pointer-events-auto motion-reduce:static motion-reduce:mt-12 motion-reduce:opacity-100"
          >
            <h2
              id="dual-title"
              className="max-w-3xl bg-grad-dual bg-clip-text font-display text-4xl font-bold leading-tight tracking-tight text-transparent sm:text-6xl md:text-7xl"
            >
              {t("title")}
            </h2>
          </div>
        </div>

        <div
          ref={cta}
          className="relative z-10 flex flex-wrap justify-center gap-2 sm:gap-3"
        >
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-11 px-5 text-sm sm:h-14 sm:px-8 sm:text-base"
          >
            <Link href="/tech">{t("ctaTech")}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-11 px-5 text-sm sm:h-14 sm:px-8 sm:text-base"
          >
            <Link href="/art">{t("ctaArt")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
