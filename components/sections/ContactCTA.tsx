import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/Button";
import { CvDownloadButton } from "@/components/ui/CvDownloadButton";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Link } from "@/lib/i18n";

/**
 * Llamada final a la acción (#contact-cta): bloque con el gradiente dual
 * cyan→coral. El texto va en el color de fondo (casi negro) porque el blanco
 * no alcanza contraste AA sobre el cyan. Botones: Hablemos → /contact y
 * descarga del CV.
 *
 * @example
 * <ContactCTA /> // cierre de la home
 */
export function ContactCTA() {
  const t = useTranslations("contactCta");

  return (
    <SectionWrapper id="contact-cta" labelledBy="contact-cta-title">
      <div className="relative overflow-hidden rounded-3xl bg-grad-dual px-6 py-14 text-center text-bg-base sm:px-12 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-white/25 blur-3xl"
        />
        <h2
          id="contact-cta-title"
          className="relative mx-auto max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl"
        >
          {t("title")}
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-lg text-bg-base/80">
          {t("subtitle")}
        </p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <Button
            asChild
            size="lg"
            className="bg-bg-base text-fg-primary hover:bg-bg-elevated"
          >
            <Link href="/contact">{t("ctaTalk")}</Link>
          </Button>
          <CvDownloadButton
            variant="outline"
            size="lg"
            className="border-bg-base/40 text-bg-base hover:border-bg-base hover:bg-bg-base/10"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
