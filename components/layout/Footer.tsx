import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

import { FooterBottom } from "@/components/layout/FooterBottom";
import { Container } from "@/components/ui/Container";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { navItems, siteConfig } from "@/content/data/site";
import { Link } from "@/lib/i18n";

/** Título de columna del footer. */
function ColumnTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-fg-secondary">
      {children}
    </h2>
  );
}

/** Enlace externo con icono y aviso accesible de nueva pestaña. */
function ExternalLink({
  href,
  icon,
  label,
  hint,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  hint: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-fg-secondary transition-colors hover:text-fg-primary"
    >
      <span className="size-4 [&_svg]:size-4">{icon}</span>
      {label}
      <span className="sr-only">{hint}</span>
    </a>
  );
}

/**
 * Pie de página: firma dual, navegación, contacto, redes y copyright.
 * Server Component (el único fragmento cliente es `FooterBottom`).
 *
 * @example
 * <Footer /> // en app/[locale]/layout.tsx, tras <main>
 */
export function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const tm = useTranslations("metadata");
  const tc = useTranslations("common");
  const { social, email, phone } = siteConfig;

  return (
    <footer className="mt-24 border-t border-border bg-bg-base/60 backdrop-blur-sm">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="bg-grad-dual bg-clip-text font-display text-3xl font-bold tracking-tight text-transparent">
              {tm("siteName")}
            </p>
            <p className="max-w-xs text-fg-secondary">{t("tagline")}</p>
          </div>

          <nav aria-label={t("navTitle")}>
            <ColumnTitle>{t("navTitle")}</ColumnTitle>
            <ul className="space-y-2">
              {navItems.map(({ key, href }) => (
                <li key={key}>
                  <Link
                    href={href}
                    className="text-fg-secondary transition-colors hover:text-fg-primary"
                  >
                    {tn(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <ColumnTitle>{t("contactTitle")}</ColumnTitle>
            <ul className="space-y-2 text-fg-secondary">
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-fg-primary"
                >
                  <Mail aria-hidden="true" className="size-4" />
                  <span className="sr-only">{t("emailLabel")}:</span>
                  {email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-fg-primary"
                >
                  <Phone aria-hidden="true" className="size-4" />
                  <span className="sr-only">{t("phoneLabel")}:</span>
                  {phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin aria-hidden="true" className="size-4" />
                {t("location")}
              </li>
            </ul>
          </div>

          <div>
            <ColumnTitle>{t("socialTitle")}</ColumnTitle>
            <ul className="space-y-2">
              <li>
                <ExternalLink
                  href={social.linkedin}
                  icon={<LinkedinIcon />}
                  label={t("linkedin")}
                  hint={tc("externalLink")}
                />
              </li>
              <li>
                <ExternalLink
                  href={social.github}
                  icon={<GithubIcon />}
                  label={t("github")}
                  hint={tc("externalLink")}
                />
              </li>
              <li>
                <ExternalLink
                  href={social.previousPortfolio}
                  icon={<Globe aria-hidden="true" />}
                  label={t("previousPortfolio")}
                  hint={tc("externalLink")}
                />
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12">
          <FooterBottom />
        </div>
      </Container>
    </footer>
  );
}
