"use client";

import dynamic from "next/dynamic";

import { useAfterInteraction } from "@/lib/use-after-interaction";

/**
 * Efectos decorativos que no son necesarios para el primer render: cursor
 * custom y lluvia del easter egg. Se cargan en chunks aparte, sin SSR.
 */
const CustomCursor = dynamic(
  () => import("@/components/layout/CustomCursor").then((mod) => mod.CustomCursor),
  { ssr: false },
);
const KonamiRain = dynamic(
  () => import("@/components/effects/KonamiRain").then((mod) => mod.KonamiRain),
  { ssr: false },
);

/** Monta los efectos decorativos diferidos.
 *
 * @example
 * <LazyEffects /> // cursor (tras interacción) y Konami, en chunks aparte
 */
export function LazyEffects() {
  // El cursor espera a la primera interacción (y solo existe con puntero fino).
  // Konami no: debe estar escuchando desde la primera tecla.
  const interacted = useAfterInteraction();
  return (
    <>
      {interacted && <CustomCursor />}
      <KonamiRain />
    </>
  );
}
