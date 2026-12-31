import { useLocale, useTranslations } from "next-intl";

import { WifiDiagram } from "@/components/tech/WifiDiagram";
import { WifiFindings } from "@/components/tech/WifiFindings";
import { Card } from "@/components/ui/Card";
import { caseConclusions, methodSteps } from "@/content/data/profile";
import { pickText } from "@/lib/localized";


/**
 * Caso de estudio de la tesis (#case): contexto, objetivo, metodología con
 * diagrama, hallazgos WPA/WPA2/WPA3 y conclusiones.
 *
 * @example
 * <WifiCaseStudy /> // caso de estudio de `/tech`
 */
export function WifiCaseStudy() {
  const t = useTranslations("tech.case");
  const locale = useLocale();

  return (
    <article aria-labelledby="case-title" className="space-y-14">
      <header className="max-w-3xl">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent-engineer">{t("eyebrow")}</p>
        <h2 id="case-title" className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
          {t("title")}
        </h2>
        <p className="mt-3 text-lg text-fg-secondary">{t("subtitle")}</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {(["context", "objective"] as const).map((key) => (
          <Card key={key} interactive={false} className="p-6">
            <h3 className="font-display text-xl font-semibold text-accent-engineer">{t(`${key}.title`)}</h3>
            <p className="mt-3 leading-relaxed text-fg-secondary">{t(`${key}.text`)}</p>
          </Card>
        ))}
      </div>

      <section aria-labelledby="method-title" className="space-y-6">
        <h3 id="method-title" className="font-display text-2xl font-semibold">{t("method.title")}</h3>
        <p className="max-w-2xl text-fg-secondary">{t("method.intro")}</p>
        <WifiDiagram
          label={t("diagram.label")}
          attacker={t("diagram.attacker")}
          network={t("diagram.network")}
          lab={t("diagram.lab")}
        />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {methodSteps.map((step, i) => (
            <li key={step.id}>
              <Card interactive={false} className="h-full p-5">
                <span className="font-mono text-sm text-accent-engineer">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-2 font-display text-lg font-semibold">{pickText(locale, step.title)}</h4>
                <p className="mt-1 text-sm text-fg-secondary">{pickText(locale, step.text)}</p>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="findings-title" className="space-y-6">
        <h3 id="findings-title" className="font-display text-2xl font-semibold">{t("findings.title")}</h3>
        <p className="text-fg-secondary">{t("findings.intro")}</p>
        <WifiFindings />
      </section>

      <section aria-labelledby="conclusions-title" className="space-y-4">
        <h3 id="conclusions-title" className="font-display text-2xl font-semibold">{t("conclusions.title")}</h3>
        <ul className="max-w-3xl list-disc space-y-2 pl-5 text-fg-secondary marker:text-accent-engineer">
          {caseConclusions.map((text, i) => <li key={i}>{pickText(locale, text)}</li>)}
        </ul>
        {t("sampleNote").trim() !== "" && (
          <p className="font-mono text-xs text-fg-secondary">{t("sampleNote")}</p>
        )}
      </section>
    </article>
  );
}
