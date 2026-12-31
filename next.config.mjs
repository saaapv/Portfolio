import createNextIntlPlugin from "next-intl/plugin";

/** Registra la config de request de next-intl (carga de mensajes por locale). */
const withNextIntl = createNextIntlPlugin("./lib/i18n-request.ts");

/**
 * Cabeceras de seguridad para todas las rutas: evitan que el sitio se incruste
 * en iframes ajenos (clickjacking), que el navegador "adivine" tipos de archivo
 * y limitan la información de referencia y los permisos del navegador.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  cacheComponents: true,
  images: {
    // AVIF primero, WebP como respaldo.
    formats: ["image/avif", "image/webp"],
  },
  partialPrefetching: true,
  experimental: {
    // Todas las rutas leen `[locale]` (URL data) y se prerenderizan con
    // `generateStaticParams`, así que la validación implícita de "instant
    // navigation" (solo dev) da falsos positivos. Solo valida segmentos que
    // declaren `export const instant` de forma explícita.
    instantInsights: { validationLevel: "manual-warning" },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
