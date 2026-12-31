import {
  Fraunces,
  Inter,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";

/**
 * Tipografías del sitio, cargadas con `next/font` (self-hosted, sin CLS).
 * Cada una expone una CSS variable que Tailwind consume en `fontFamily`.
 *
 * - display → Space Grotesk (headings, línea ingeniero)
 * - body    → Inter (texto corrido)
 * - accent  → Fraunces (acento artístico, itálica en /art)
 * - mono    → JetBrains Mono (código y métricas)
 */
export const fontDisplay = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

/** Inter: texto corrido (`--font-body`, clase `font-body`). */
export const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

/** Fraunces (normal + itálica): acento de la línea artística (`--font-accent`). Sin preload: solo se usa en `/art`. */
export const fontAccent = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-accent",
  display: "swap",
  // Solo se usa en /art y en acentos puntuales: no compite con las fuentes críticas del primer render.
  preload: false,
});

/** JetBrains Mono: código, métricas y etiquetas técnicas (`--font-mono`, clase `font-mono`). */
export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

/** Clases a aplicar en `<html>` para exponer las 4 CSS variables de fuente. */
export const fontVariables = [
  fontDisplay.variable,
  fontBody.variable,
  fontAccent.variable,
  fontMono.variable,
].join(" ");
