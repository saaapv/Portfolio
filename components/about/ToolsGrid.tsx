import {
  Camera,
  Code2,
  Database,
  Globe,
  PenTool,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Video,
} from "lucide-react";
import type { ComponentType } from "react";
import { useTranslations } from "next-intl";

import { MotionIcon, NetworkGridIcon, TattooIcon } from "@/components/about/ToolIcons";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { aboutTools, type AboutToolKey } from "@/content/data/aboutTools";
import { cn } from "@/lib/utils";

const ICONS: Record<AboutToolKey, ComponentType<{ className?: string }>> = {
  code: Code2,
  web: Globe,
  security: ShieldCheck,
  networks: NetworkGridIcon,
  data: Database,
  ecommerce: ShoppingBag,
  video: Video,
  design: PenTool,
  illustration: Palette,
  photo: Camera,
  tattoo: TattooIcon,
  motion: MotionIcon,
};

/** Grid de herramientas: icono (lucide o SVG propio), área y nombres propios.
 *
 * @example
 * // Lee `aboutTools` (content/data/aboutTools.ts) y las etiquetas de `about.tools`.
 * <ToolsGrid />
 */
export function ToolsGrid() {
  const t = useTranslations("about.tools.items");

  return (
    <RevealOnScroll
      stagger={0.05}
      itemClassName="h-full"
      className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
    >
      {aboutTools.map((tool) => {
        const Icon = ICONS[tool.key];
        const engineer = tool.line === "engineer";
        return (
          <Card
            key={tool.key}
            accent={engineer ? "engineer" : "artist"}
            className="flex h-full flex-col gap-3 p-5"
          >
            <Icon
              className={cn("size-7", engineer ? "text-accent-engineer" : "text-accent-artist")}
            />
            <h3 className="font-display text-lg font-semibold">{t(tool.key)}</h3>
            <ul className="mt-auto flex flex-wrap gap-1.5">
              {tool.names.map((name) => (
                <li key={name}>
                  <Badge variant={engineer ? "engineer" : "artist"}>{name}</Badge>
                </li>
              ))}
            </ul>
          </Card>
        );
      })}
    </RevealOnScroll>
  );
}
