import type { Config } from "tailwindcss";

/**
 * Tailwind config del portafolio de Santiago Pantoja.
 *
 * Los valores reales de los design tokens viven como CSS variables en
 * `app/globals.css` (fuente única de verdad). Aquí solo se exponen como
 * utilidades de Tailwind: `bg-bg-base`, `text-fg-primary`, `border-border`,
 * `text-accent-engineer`, `bg-grad-dual`, `font-display`, etc.
 *
 * Nota (Tailwind 4): este archivo se carga desde globals.css con `@config`.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-base": "var(--bg-base)",
        "bg-elevated": "var(--bg-elevated)",
        surface: "var(--surface)",
        border: "var(--border)",
        "fg-primary": "var(--fg-primary)",
        "fg-secondary": "var(--fg-secondary)",
        "fg-muted": "var(--fg-muted)",
        "accent-engineer": "var(--accent-engineer)",
        "accent-engineer-2": "var(--accent-engineer-2)",
        "accent-artist": "var(--accent-artist)",
        "accent-artist-2": "var(--accent-artist-2)",
      },
      backgroundImage: {
        /** Gradiente firma: cyan (ingeniero) → coral (artista). */
        "grad-dual": "var(--grad-dual)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        accent: ["var(--font-accent)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      // El `container` (max 1280px + padding responsive) se define en
      // `app/globals.css` con `@utility container` (Tailwind 4).
      keyframes: {
        /** Deriva lenta del fondo mesh con transform (compositor), usar con `animate-mesh-shift`. */
        "mesh-shift": {
          "0%, 100%": { transform: "translate3d(-5%, -3%, 0) scale(1)" },
          "50%": { transform: "translate3d(5%, 3%, 0) scale(1.08)" },
        },
        /** Cinta infinita: duplicar el contenido y animar -50%. */
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        /** Entrada de página (template.tsx): fade + scale sutil. */
        "page-in": {
          "0%": { opacity: "0", transform: "scale(0.985)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        /** Fade genérico (solo opacity): reemplaza a `page-in` con reduced motion. */
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "mesh-shift": "mesh-shift 30s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        // `backwards` (no `both`): al terminar no deja `transform`, que
        // rompería los `position: fixed` descendientes.
        "page-in": "page-in 0.4s cubic-bezier(0.22, 1, 0.36, 1) backwards",
        "fade-in": "fade-in 0.25s ease-out backwards",
        "fade-up": "fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
};

export default config;
