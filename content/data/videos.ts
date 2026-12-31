/**
 * Video de la galería de videos (página `/art` y proyecto «Proyectos de video»).
 * AQUÍ se agrega, edita o quita un video: copia una línea de `showcaseVideos`
 * y cambia sus datos. El orden de la lista es el orden en pantalla.
 *
 * - Video de Vimeo: pon `vimeo` con el número (`"1006823245"`, lo que sigue a
 *   `vimeo.com/`) o el link completo. Si es no listado agrega `hash` (el código
 *   al final del link `vimeo.com/<id>/<hash>`). En Vimeo, Privacidad →
 *   «Dónde se puede incrustar» debe permitir tu sitio.
 * - Video propio (mp4): pon `file` con la ruta en `/public` (por ejemplo
 *   `"/videos/mi-video.mp4"`, H.264, idealmente < 30 MB) y un `poster`.
 * - Portada: la de los videos de Vimeo se obtiene sola de Vimeo. Con `poster`
 *   (JPEG, PNG o WebP en `/public`) pones la tuya, que tiene prioridad.
 */
export interface ProjectVideo {
  /** Número o link del video de Vimeo. */
  vimeo?: string;
  /** Ruta de un mp4 propio en `/public` (alternativa a `vimeo`). */
  file?: string;
  /** Título en español. */
  title_es: string;
  /** Título en inglés. */
  title_en: string;
  /** Solo para videos de Vimeo no listados. */
  hash?: string;
  /** Portada propia (ruta en `/public`). Obligatoria para `file`; opcional para Vimeo. */
  poster?: string;
}

/** Videos mostrados en `/art` y en el proyecto «Proyectos de video», en este orden. */
export const showcaseVideos: readonly ProjectVideo[] = [
  { vimeo: "1006828249", title_es: "Color grading", title_en: "Color grading" },
  { vimeo: "1006823245", title_es: "Mi trabajo como tatuador", title_en: "My work as a tattoo artist" },
  { vimeo: "1006823582", title_es: "Video cotidiano", title_en: "Everyday video" },
  { vimeo: "1238635486", title_es: "Edit de viaje", title_en: "Travel edit" },
  { vimeo: "1238621576", title_es: "Promo de hostal", title_en: "Hostel promo" },
  { vimeo: "1006830919", title_es: "Random humor", title_en: "Random humor" },
  { vimeo: "1006831179", title_es: "Práctica de pintura", title_en: "Painting practice" },
  { vimeo: "1006831238", title_es: "Campaña de expectativa", title_en: "Teaser campaign" },
  {
    file: "/videos/practica-tatuaje.mp4",
    poster: "/images/art/practica-tatuaje.jpg",
    title_es: "Práctica de tatuaje",
    title_en: "Tattoo practice",
  },
];
