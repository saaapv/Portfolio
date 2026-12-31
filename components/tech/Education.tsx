import { Award, GraduationCap } from "lucide-react";
import { useLocale } from "next-intl";

import { Card } from "@/components/ui/Card";
import { education } from "@/content/data/profile";
import { pickText } from "@/lib/localized";

const ICONS = { graduation: GraduationCap, award: Award } as const;

/**
 * Formación y certificaciones de `/tech`. Los elementos salen de
 * `content/data/profile.ts → education`: agrega o quita bloques allí.
 *
 * @example
 * <Education /> // una tarjeta por cada elemento de `education`
 */
export function Education() {
  const locale = useLocale();

  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {education.map((item) => {
        const Icon = ICONS[item.icon];
        return (
          <li key={item.id}>
            <Card accent="engineer" className="flex h-full gap-4 p-6">
              <Icon aria-hidden="true" className="size-8 shrink-0 text-accent-engineer" />
              <div>
                <h3 className="font-display text-lg font-semibold">{pickText(locale, item.title)}</h3>
                <p className="font-mono text-sm text-accent-engineer">{pickText(locale, item.place)}</p>
                <p className="mt-2 text-fg-secondary">{pickText(locale, item.text)}</p>
              </div>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
