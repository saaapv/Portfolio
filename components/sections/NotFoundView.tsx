import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/Button";
import { Link } from "@/lib/i18n";

/**
 * Ilustración dual: un "404" donde el 0 es el choque de dos órbitas (cyan =
 * ingeniería, coral = arte) que se solapan. Solo SVG + CSS; las órbitas giran
 * despacio (transform) y se detienen con `prefers-reduced-motion`.
 */
function DualIllustration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 520 200"
      className="mx-auto h-auto w-full max-w-md"
      fill="none"
      strokeWidth="14"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id="nf-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent-engineer)" />
          <stop offset="1" stopColor="var(--accent-artist)" />
        </linearGradient>
      </defs>
      {/* 4 · 4 */}
      <path d="M118 30 52 128h86M118 30v140M118 128v42" stroke="url(#nf-grad)" />
      <path d="M470 30 404 128h86M470 30v140M470 128v42" stroke="url(#nf-grad)" />
      {/* 0: dos órbitas que se solapan */}
      <g className="origin-center animate-[spin_18s_linear_infinite] [transform-box:fill-box] motion-reduce:animate-none">
        <ellipse cx="244" cy="100" rx="38" ry="64" stroke="var(--accent-engineer)" opacity="0.9" />
      </g>
      <g className="origin-center animate-[spin_24s_linear_infinite_reverse] [transform-box:fill-box] motion-reduce:animate-none">
        <ellipse cx="276" cy="100" rx="38" ry="64" stroke="var(--accent-artist)" opacity="0.9" />
      </g>
    </svg>
  );
}

/** Contenido de la página 404 (localizado): ilustración, mensaje y botón al inicio.
 *
 * @example
 * <NotFoundView /> // contenido del 404 localizado
 */
export function NotFoundView() {
  const t = useTranslations("notFound");

  return (
    <section
      aria-labelledby="not-found-title"
      className="flex min-h-[calc(100dvh-var(--navbar-height))] flex-col items-center justify-center py-16 text-center"
    >
      <DualIllustration />
      <p className="mt-8 font-mono text-sm uppercase tracking-[0.3em] text-accent-engineer">
        {t("code")}
      </p>
      <h1
        id="not-found-title"
        className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-6xl"
      >
        {t("title")}
      </h1>
      <p className="mt-4 max-w-md text-lg text-fg-secondary">{t("body")}</p>
      <Button asChild size="lg" className="mt-10">
        <Link href="/">{t("home")}</Link>
      </Button>
    </section>
  );
}
