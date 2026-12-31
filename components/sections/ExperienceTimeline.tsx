import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { TimelineList, type TimelineEntry } from "@/components/sections/TimelineList";
import { Button } from "@/components/ui/Button";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { experienceEntries } from "@/content/data/experience";
import { Link, type Locale } from "@/lib/i18n";
import { pick } from "@/lib/localized";

/**
 * Timeline condensado (#experience): las etapas de `experienceEntries` con
 * `showOnHome: true` (si no hay ninguna, la sección no se muestra), con una línea SVG que se dibuja al hacer scroll y un enlace a la
 * trayectoria completa (`/experience`, Fase 5).
 *
 * @example
 * <ExperienceTimeline /> // home: etapas de `experienceEntries` con `showOnHome: true`
 */
export function ExperienceTimeline() {
  const t = useTranslations("timeline");

  const locale = useLocale() as Locale;
  const entries: TimelineEntry[] = experienceEntries
    .filter((entry) => entry.showOnHome)
    .map((entry) => ({
      id: entry.id,
      company: entry.company,
      role: pick(locale, entry.role_es, entry.role_en),
      description:
        pick(locale, entry.summary_es, entry.summary_en) ?? pick(locale, entry.bullets_es, entry.bullets_en)[0] ?? "",
      tone: entry.tone,
    }));

  if (entries.length === 0) return null;

  return (
    <SectionWrapper id="experience" labelledBy="experience-title">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10">
          <h2
            id="experience-title"
            className="font-display text-4xl font-bold tracking-tight sm:text-5xl"
          >
            {t("title")}
          </h2>
          <p className="mt-3 text-lg text-fg-secondary">{t("subtitle")}</p>
        </div>

        <TimelineList items={entries} />

        <div className="mt-10 pl-10 sm:pl-14">
          <Button asChild variant="ghost">
            <Link href="/experience">
              {t("viewAll")}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
}
