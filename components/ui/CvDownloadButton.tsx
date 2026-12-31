import { Download } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Button, type ButtonProps } from "@/components/ui/Button";
import { cvPath } from "@/content/data/site";
import type { Locale } from "@/lib/i18n";

/** Props de {@link CvDownloadButton} (subconjunto de `ButtonProps`). */
export type CvDownloadButtonProps = Pick<
  ButtonProps,
  "variant" | "size" | "className"
>;

/**
 * Botón de descarga del CV en el idioma activo (ES/EN).
 * Los PDF viven en `public/cv/` (rutas en `content/data/site.ts`).
 * Funciona en Server y Client Components.
 *
 * @example
 * <CvDownloadButton variant="secondary" size="lg" />
 */
export function CvDownloadButton({
  variant = "secondary",
  size = "sm",
  className,
}: CvDownloadButtonProps) {
  const t = useTranslations("common");
  const locale = useLocale() as Locale;

  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={cvPath[locale]} download>
        <Download aria-hidden="true" />
        {t("downloadCv")}
      </a>
    </Button>
  );
}
