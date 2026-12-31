import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/** Icono propio: máquina de tatuar (cuerpo, aguja y gota de tinta).
 *
 * @example
 * <TattooIcon className="size-6" aria-hidden="true" />
 */
export function TattooIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="7" y="3" width="6" height="10" rx="2" />
      <path d="M10 13v6" />
      <path d="M10 19l-1 2 1-.6 1 .6z" />
      <path d="M16 6c1.5 1.6 2.5 3 2.5 4.3a2.5 2.5 0 0 1-5 0C13.5 9 14.5 7.6 16 6z" />
    </svg>
  );
}

/** Icono propio: curva de movimiento (keyframes unidos por una curva bézier).
 *
 * @example
 * <MotionIcon className="size-6" aria-hidden="true" />
 */
export function MotionIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="5" cy="18" r="1.8" />
      <circle cx="19" cy="6" r="1.8" />
      <path d="M6.8 18C12 18 12 6 17.2 6" />
      <path d="M3 21h18" opacity="0.5" />
    </svg>
  );
}

/** Icono propio: rejilla de nodos conectados (redes).
 *
 * @example
 * <NetworkGridIcon className="size-6" aria-hidden="true" />
 */
export function NetworkGridIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="5" cy="5" r="1.8" />
      <circle cx="19" cy="5" r="1.8" />
      <circle cx="12" cy="19" r="1.8" />
      <path d="M6.6 5.6L10.8 17.4M17.4 5.6L13.2 17.4M6.8 5h10.4" />
    </svg>
  );
}
