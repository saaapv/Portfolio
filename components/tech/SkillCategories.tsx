import { Code2, Database, Network, Server, ShieldCheck, ShoppingBag, Users } from "lucide-react";
import type { ComponentType } from "react";
import { useTranslations } from "next-intl";

import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { getSkillsByCategory, techCategories, type SkillCategory } from "@/content/data/skills";

const ICONS: Partial<Record<SkillCategory, ComponentType<{ className?: string }>>> = {
  frontend: Code2,
  backend: Server,
  security: ShieldCheck,
  it: Network,
  data: Database,
  ecommerce: ShoppingBag,
  crm: Users,
};

/** Tarjetas de habilidades por categoría (Frontend, Backend, Seguridad…).
 *
 * @example
 * <SkillCategories /> // skills agrupadas por categoría (content/data/skills.ts)
 */
export function SkillCategories() {
  const t = useTranslations("skills.categories");

  return (
    <RevealOnScroll
      stagger={0.06}
      itemClassName="h-full"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {techCategories.map((category) => {
        const Icon = ICONS[category] ?? Code2;
        const items = getSkillsByCategory(category);
        return (
          <Card key={category} accent="engineer" className="flex h-full flex-col gap-4 p-6">
            <div className="flex items-center gap-3">
              <Icon aria-hidden="true" className="size-6 text-accent-engineer" />
              <h3 className="font-display text-lg font-semibold">{t(category)}</h3>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {items.map((item) => (
                <li key={item.name}><Badge variant="engineer">{item.name}</Badge></li>
              ))}
            </ul>
          </Card>
        );
      })}
    </RevealOnScroll>
  );
}
