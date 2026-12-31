import { Mail, MapPin, Globe } from "lucide-react";
import { useTranslations } from "next-intl";

import { LinkedinIcon } from "@/components/ui/BrandIcons";
import { CvDownloadButton } from "@/components/ui/CvDownloadButton";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/content/data/site";

const LINK = "flex items-center gap-3 rounded-lg py-2 text-fg-primary transition-colors hover:text-accent-engineer";

/** Columna derecha de `/contact`: CV destacado, correo, LinkedIn, ubicación y portafolio previo.
 *
 * @example
 * <ContactAside /> // email, teléfono, redes y CV desde `siteConfig`
 */
export function ContactAside() {
  const t = useTranslations("contact.aside");
  const tf = useTranslations("footer");

  return (
    <aside aria-labelledby="aside-title" className="space-y-6">
      <Card accent="dual" interactive={false} className="bg-grad-dual p-8 text-bg-base">
        <h2 className="font-display text-2xl font-bold">{t("cvTitle")}</h2>
        <p className="mt-2 text-bg-base/80">{t("cvBody")}</p>
        <CvDownloadButton
          size="lg"
          variant="outline"
          className="mt-6 w-full justify-center border-bg-base bg-bg-base text-fg-primary hover:bg-bg-elevated sm:w-auto"
        />
      </Card>

      <Card interactive={false} className="p-6">
        <h2 id="aside-title" className="font-display text-xl font-semibold">{t("title")}</h2>
        <ul className="mt-3 divide-y divide-border">
          <li>
            <a className={LINK} href={`mailto:${siteConfig.email}`}>
              <Mail aria-hidden="true" className="size-5 text-accent-engineer" />
              <span><span className="sr-only">{t("email")}: </span>{siteConfig.email}</span>
            </a>
          </li>
          <li>
            <a className={LINK} href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedinIcon aria-hidden="true" className="size-5 text-accent-engineer" />
              {t("linkedin")}
            </a>
          </li>
          <li className="flex items-center gap-3 py-2">
            <MapPin aria-hidden="true" className="size-5 text-accent-artist" />
            <span><span className="sr-only">{t("location")}: </span>{tf("location")}</span>
          </li>
          <li>
            <a className={LINK} href={siteConfig.social.previousPortfolio} target="_blank" rel="noopener noreferrer">
              <Globe aria-hidden="true" className="size-5 text-accent-artist" />
              {t("previous")}
            </a>
          </li>
        </ul>
      </Card>
    </aside>
  );
}
