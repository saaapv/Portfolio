"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

/**
 * `true` si el usuario pidió reducir el movimiento. Reacciona a cambios en caliente.
 *
 * Seguro para hidratación: el servidor y el primer render del cliente usan
 * `serverDefault`; React pasa al valor real justo después de hidratar. Úsalo en
 * lugar de `useReducedMotion` de Framer Motion, que lee `matchMedia` ya en el
 * primer render del cliente y, si el componente ramifica su estructura según
 * el valor, provoca un error de hidratación (React #418) solo a los usuarios
 * con la preferencia activada.
 *
 * @param serverDefault - Valor asumido en el servidor y durante la hidratación.
 *   `false` (por defecto) renderiza la versión animada; `true` la estática.
 */
export function usePrefersReducedMotion(serverDefault = false): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => serverDefault,
  );
}
