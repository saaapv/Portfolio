import Image from "next/image";

import { Marquee } from "@/components/animations/Marquee";
import { brands } from "@/content/data/artGallery";
import { getImageSizeOr } from "@/lib/media";

/** Una pasada completa de la lista de marcas (tarjetas de ancho fijo). */
function BrandCards({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-4"
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
    >
      {brands.map((brand) => (
        <li
          key={brand.id}
          className="flex h-24 w-56 shrink-0 items-center justify-center rounded-xl border border-border bg-surface p-4 text-center transition-colors hover:border-accent-artist/50"
        >
          {brand.logo ? (
            <Image src={brand.logo} alt={brand.name} {...getImageSizeOr(brand.logo, { width: 160, height: 64 })} className="h-12 w-auto object-contain" />
          ) : (
            <span className="font-accent text-lg italic leading-tight text-fg-primary">{brand.name}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

/**
 * Marcas con las que trabajó, en una cinta que se mueve sola (45 s por vuelta;
 * se pausa con el cursor o el foco y, con «reducir movimiento», se detiene y
 * se puede desplazar a mano). Con `logo` se muestra la imagen; sin él, el
 * nombre. Los logos van en `public/images/brands`. La repetición de la lista
 * (para pantallas anchas) va `aria-hidden` + `inert`.
 *
 * @param props.label - Título accesible de la lista (de i18n).
 *
 * @example
 * <Brands label={t("brands.title")} />
 */
export function Brands({ label }: { label: string }) {
  return (
    <div role="group" aria-label={label} className="full-bleed">
      <Marquee duration={45} gapClassName="gap-4">
        <BrandCards />
        <BrandCards hidden />
      </Marquee>
    </div>
  );
}
