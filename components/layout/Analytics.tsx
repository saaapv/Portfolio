import Script from "next/script";

/**
 * Analytics opcional (Plausible, sin cookies). Solo se monta si definís
 * `NEXT_PUBLIC_ANALYTICS_DOMAIN` (p. ej. `santiagopantoja.dev`); sin la variable no
 * carga nada. `afterInteractive`: no compite con el render inicial.
 * `NEXT_PUBLIC_ANALYTICS_SRC` permite apuntar a un script propio/self-hosted.
 *
 * @example
 * <Analytics /> // no renderiza nada sin NEXT_PUBLIC_ANALYTICS_DOMAIN
 */
export function Analytics() {
  const domain = process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN;
  if (!domain) return null;
  const src = process.env.NEXT_PUBLIC_ANALYTICS_SRC ?? "https://plausible.io/js/script.js";
  return <Script src={src} data-domain={domain} strategy="afterInteractive" />;
}
