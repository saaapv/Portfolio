"use client";

import { LazyMotion, type FeatureBundle } from "framer-motion";
import type { ReactNode } from "react";

/** Carga las features de framer-motion en un chunk aparte (fuera del JS inicial). */
const loadFeatures = (): Promise<FeatureBundle> =>
  import("@/lib/motion-features").then((mod) => mod.default);

/**
 * Provider de `LazyMotion`: los componentes usan `m.*` (ligero) y el motor de
 * animación llega en un chunk asíncrono tras la hidratación.
 *
 * @example
 * <MotionProvider>{children}</MotionProvider> // habilita los componentes `m.*` de framer-motion
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={loadFeatures}>{children}</LazyMotion>;
}
