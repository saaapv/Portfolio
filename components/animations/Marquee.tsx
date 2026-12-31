import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Props de {@link Marquee}. */
export interface MarqueeProps {
  /**
   * Contenido a repetir (logos, chips, texto). Debe ocupar al menos el ancho
   * del contenedor; si es corto, repite elementos en el padre.
   */
  children: ReactNode;
  /** Segundos que tarda un ciclo completo. Mayor = más lento. */
  duration?: number;
  /** Invierte la dirección (derecha → izquierda por defecto). */
  reverse?: boolean;
  /** Pausa la animación al hacer hover o al enfocar con teclado. */
  pauseOnHover?: boolean;
  /** Clase para el espaciado entre elementos (por defecto `gap-8`). */
  gapClassName?: string;
  className?: string;
}

/**
 * Cinta de scroll infinito en CSS puro (sin JS, apta para Server Components).
 *
 * Renderiza el contenido dos veces y desplaza el track −50%. La copia es
 * `inert` y `aria-hidden` para no duplicar contenido a lectores de pantalla
 * ni al foco. Con `prefers-reduced-motion` se detiene y permite scroll manual.
 *
 * @example
 * <Marquee duration={30}>{skills.map((s) => <Badge key={s}>{s}</Badge>)}</Marquee>
 */
export function Marquee({
  children,
  duration = 40,
  reverse = false,
  pauseOnHover = true,
  gapClassName = "gap-8",
  className,
}: MarqueeProps) {
  const style: CSSProperties = {
    animationDuration: `${duration}s`,
    animationDirection: reverse ? "reverse" : "normal",
  };

  const copyClasses = cn("flex shrink-0 items-center pr-8", gapClassName);

  return (
    <div
      className={cn(
        "group relative overflow-hidden motion-reduce:overflow-x-auto",
        "[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className,
      )}
    >
      <div
        style={style}
        className={cn(
          "flex w-max animate-marquee motion-reduce:animate-none",
          pauseOnHover &&
            "group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]",
        )}
      >
        <div className={copyClasses}>{children}</div>
        <div className={copyClasses} aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}
