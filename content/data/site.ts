import type { Locale } from "@/lib/i18n";

/**
 * Datos estáticos del sitio que NO son copy traducible:
 * URLs, contacto, rutas de archivos y navegación.
 * Para cambiar un enlace o dato de contacto, edita este archivo.
 */

/** Datos de contacto y redes. Fuente: CV de Santiago. */
export const siteConfig = {
  email: "santpantov@gmail.com",
  phone: "+57 323 456 6597",
  /** Año de lanzamiento: fallback del copyright antes de hidratar. */
  launchYear: 2026,
  social: {
    linkedin: "https://www.linkedin.com/in/santiago-andres-pantoja-villota",
    // Perfil de GitHub confirmado por el usuario.
    github: "https://github.com/saaapv",
    previousPortfolio: "https://saaapv.github.io/Portfolio",
  },
} as const;

/** Ruta pública del CV por idioma (los PDF se agregan en /public/cv). */
export const cvPath: Record<Locale, string> = {
  es: "/cv/Santiago-Pantoja-CV-ES.pdf",
  en: "/cv/Santiago-Pantoja-CV-EN.pdf",
};

/**
 * Showreel (video de presentación) de la home y de `/art`. Para cambiarlo: copia
 * tu video a `public/videos/` (MP4, idealmente < 30 MB), una portada
 * `.jpg`/`.jpeg`/`.png`/`.webp` a `public/images/` y apunta `src` y `poster` a ellos.
 * - `autoplay: true` → arranca solo al entrar en pantalla (sin sonido, en bucle;
 *   la persona puede activar el sonido, pausar o ver en pantalla completa).
 *   `false` → portada con botón play que abre el video en grande.
 * - `isPlaceholder: true` muestra un aviso de «ejemplo».
 * Ver MANUAL_EDICION.md → §5.
 */
export const showreel = {
  src: "/videos/showreel.mp4",
  poster: "/images/showreel-poster.jpg",
  autoplay: true,
  isPlaceholder: false,
} as const;

/**
 * Foto de perfil: se muestra en el inicio (junto a tu nombre) y en «Sobre mí».
 * Copia tu foto a `public/images/profile/` (JPEG, PNG, WebP o AVIF; idealmente
 * cuadrada, mínimo 800 px) y pon aquí su ruta.
 * `showOnHome: false` la quita del inicio (sigue en «Sobre mí»).
 */
export const profilePhoto = {
  src: "/images/profile/perfil.jpg",
  showOnHome: true,
} as const;

/**
 * Interruptores de secciones: pon `false` para ocultar una sección completa de
 * una página (no hace falta borrar nada). Además, una sección cuya lista está
 * vacía (sin piezas, sin proyectos, sin marcas…) se oculta sola.
 * El Hero y el llamado a contactar siempre se muestran.
 */
export const sections = {
  home: { dual: true, skills: true, featured: true, showreel: true, experience: true },
  about: { journey: true, tools: true },
  tech: { skills: true, projects: true, caseStudy: true, education: true },
  art: { showreel: true, videos: true, tattoos: true, design: false, process: true, brands: true },
} as const;

/** Clave de i18n dentro de `nav.*` de cada enlace principal. */
export type NavKey = "home" | "about" | "tech" | "art" | "experience" | "contact";

/** Enlaces del menú principal (orden de aparición). */
export const navItems: ReadonlyArray<{ key: NavKey; href: string }> = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "tech", href: "/tech" },
  { key: "art", href: "/art" },
  { key: "experience", href: "/experience" },
  { key: "contact", href: "/contact" },
];

/** Nombre de la cookie que next-intl usa para recordar el idioma. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** Clave de localStorage donde se guarda la preferencia de idioma. */
export const LOCALE_STORAGE_KEY = "locale";

/** Clave de sessionStorage que marca que el preloader ya se mostró en esta sesión. */
export const PRELOADER_STORAGE_KEY = "preloader-seen";
