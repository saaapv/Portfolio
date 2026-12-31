import { useTranslations } from "next-intl";

import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const PROTOCOLS = [
  { key: "wpa", name: "WPA", level: 1 },
  { key: "wpa2", name: "WPA2", level: 2 },
  { key: "wpa3", name: "WPA3", level: 3 },
] as const;

/** Comparativo WPA / WPA2 / WPA3: cifrado, riesgo principal y medidor de resistencia.
 *
 * @example
 * <WifiFindings /> // tabla comparativa WPA / WPA2 / WPA3
 */
export function WifiFindings() {
  const t = useTranslations("tech.case.findings");

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {PROTOCOLS.map(({ key, name, level }) => (
        <Card key={key} interactive={false} accent="engineer" className="flex flex-col gap-4 p-6">
          <h4 className="font-mono text-2xl font-bold text-accent-engineer">{name}</h4>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-fg-secondary">
                {t("columns.encryption")}
              </dt>
              <dd className="mt-1 text-fg-primary">{t(`rows.${key}.encryption`)}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-fg-secondary">
                {t("columns.risk")}
              </dt>
              <dd className="mt-1 leading-relaxed text-fg-secondary">{t(`rows.${key}.risk`)}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-fg-secondary">
                {t("columns.level")}
              </dt>
              <dd className="mt-2 flex items-center gap-3">
                <span aria-hidden="true" className="flex gap-1">
                  {[1, 2, 3].map((n) => (
                    <span
                      key={n}
                      className={cn("h-2 w-8 rounded-full", n <= level ? "bg-accent-engineer" : "bg-border")}
                    />
                  ))}
                </span>
                <span className="text-fg-primary">{t(`rows.${key}.level`)}</span>
              </dd>
            </div>
          </dl>
        </Card>
      ))}
    </div>
  );
}
