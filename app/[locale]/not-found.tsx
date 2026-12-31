import type { Metadata } from "next";

import { NotFoundView } from "@/components/sections/NotFoundView";

/** La 404 no se indexa. */
export const metadata: Metadata = { robots: { index: false, follow: false } };

/**
 * 404 del idioma: se muestra dentro de `app/[locale]/layout.tsx`, así hereda
 * navbar, footer y el idioma activo (ES/EN). La dispara `notFound()` (slugs de
 * proyecto inexistentes, catch-all `[...rest]`).
 */
export default function LocaleNotFound() {
  return <NotFoundView />;
}
