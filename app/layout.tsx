import type { ReactNode } from "react";

import "./globals.css";

/**
 * Layout raíz (pass-through).
 *
 * Next.js exige un único `<html>`, pero este debe llevar `lang` dinámico según
 * el locale, así que `<html>` y `<body>` viven en `app/[locale]/layout.tsx`
 * (patrón recomendado por next-intl). Aquí solo se cargan los estilos globales.
 * Las fuentes (`next/font`) se definen en `lib/fonts.ts`.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
