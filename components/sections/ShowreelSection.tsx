import { useTranslations } from "next-intl";

import { ShowreelPlayer } from "@/components/sections/ShowreelPlayer";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { showreel } from "@/content/data/site";

/**
 * Showreel (#showreel): con `showreel.autoplay` se reproduce solo (mudo, en
 * bucle); si no, portada con botón play grande que abre el video en un modal
 * fullscreen. El video y la portada salen de `content/data/site.ts`;
 * mientras `showreel.isPlaceholder` sea true se muestra una nota indicando que
 * el archivo se puede reemplazar (ver docs/README.md).
 *
 * @example
 * <ShowreelSection /> // video de `showreel` en content/data/site.ts
 */
export function ShowreelSection() {
  const t = useTranslations("showreel");

  return (
    <SectionWrapper id="showreel" labelledBy="showreel-title">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 max-w-2xl">
          <h2
            id="showreel-title"
            className="font-display text-4xl font-bold tracking-tight sm:text-5xl"
          >
            {t("title")}
          </h2>
          <p className="mt-3 text-lg text-fg-secondary">{t("subtitle")}</p>
        </div>

        <ShowreelPlayer
          src={showreel.src}
          poster={showreel.poster}
          title={t("dialogLabel")}
          autoPlay={showreel.autoplay}
        />

        {showreel.isPlaceholder && t("replaceNote").trim() !== "" && (
          <p className="mt-4 font-mono text-xs text-fg-secondary">
            {t("replaceNote")}
          </p>
        )}
      </div>
    </SectionWrapper>
  );
}
