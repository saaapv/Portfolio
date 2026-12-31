import { useTranslations } from "next-intl";

import { Marquee } from "@/components/animations/Marquee";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { categoryKind, skills, type SkillKind } from "@/content/data/skills";
import { cn } from "@/lib/utils";

/** Color del punto según la línea de la herramienta. */
const DOT: Record<SkillKind, string> = {
  engineer: "bg-accent-engineer",
  artist: "bg-accent-artist",
  shared: "bg-grad-dual",
};

const marqueeSkills = skills.filter((skill) => skill.marquee);

/** Una pasada completa de la lista de herramientas. */
function SkillChips({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center gap-4"
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
    >
      {marqueeSkills.map(({ name, category }) => (
        <span
          key={name}
          className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-border bg-surface px-5 py-2.5 font-display text-base text-fg-secondary transition-colors hover:text-fg-primary"
        >
          <span aria-hidden="true" className={cn("size-2 rounded-full", DOT[categoryKind[category]])} />
          {name}
        </span>
      ))}
    </div>
  );
}

/**
 * Cinta infinita con el stack y las herramientas (40s por vuelta, se pausa
 * con hover o foco). La lista se repite dos veces dentro del Marquee para
 * cubrir pantallas muy anchas; la repetición va `aria-hidden` + `inert`.
 * A todo el ancho del viewport (`full-bleed`).
 *
 * @example
 * <SkillsMarquee /> // cinta de las skills con `marquee: true`
 */
export function SkillsMarquee() {
  const t = useTranslations("skills");
  if (marqueeSkills.length === 0) return null;

  return (
    <SectionWrapper
      id="skills"
      labelledBy="skills-title"
      className="py-8 sm:py-12 lg:py-16"
    >
      <h2 id="skills-title" className="sr-only">
        {t("title")}
      </h2>
      <p className="mb-5 text-center font-mono text-xs uppercase tracking-widest text-fg-secondary">
        {t("label")}
      </p>
      <div className="full-bleed">
        <Marquee duration={40} gapClassName="gap-4">
          <SkillChips />
          <SkillChips hidden />
        </Marquee>
      </div>
    </SectionWrapper>
  );
}
