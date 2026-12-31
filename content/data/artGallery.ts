/**
 * Piezas de `/art` (tatuajes, video, diseño y fotografía). Todo son
 * PLACEHOLDERS: Santiago las reemplaza con su trabajo real.
 *
 * CÓMO CARGAR TUS PIEZAS
 * 1. Copia el archivo a `public/images/art/` (.jpg, .jpeg, .png, .webp o .avif;
 *    idealmente < 2 MB: el sitio genera versiones optimizadas solo).
 * 2. En la entrada de `artPieces`, apunta `media.src` a él. `width`/`height`
 *    son opcionales: si los borras se leen del archivo automáticamente.
 * 3. Escribe `title` (español) y `title_en`, `description_es` y
 *    `description_en`, el `year` y los `tags`.
 * 4. Para una pieza nueva copia una entrada; el `id` debe ser único. El
 *    orden del array es el orden en pantalla (cada galería filtra por `type`).
 * Video: `media.video` es el video completo (mp4 en `public/videos/`) y
 * `media.preview` un clip corto mudo para el hover (opcional); `media.src`
 * es la miniatura.
 * Ver también `public/images/art/README.txt` y docs/README.md.
 */

/** Tipo de pieza: define en qué galería de `/art` aparece. */
export type ArtType = "tattoo" | "video" | "design" | "photo";

/**
 * Etiquetas de una pieza. Puedes escribir cualquier texto (`"acuarela"`): si
 * existe `art.tags.<tag>` en `messages/es.json` y `en.json` se traduce (las
 * conocidas: fineline, blackwork, lettering, color, forearm, calf, shoulder,
 * ribs, hand, back, edit, motion, social, spot); si no, se muestra tal cual.
 */
export type ArtTag = string;

/** Archivos de una pieza (rutas relativas a `/public`). */
export interface ArtMedia {
  /** Imagen (o miniatura del video): `.jpg`, `.jpeg`, `.png`, `.webp` o `.avif` en `/public`. */
  src: string;
  /** Opcional: si lo omites se lee del archivo automáticamente. */
  width?: number;
  /** Opcional: si lo omites se lee del archivo automáticamente. */
  height?: number;
  /** Video completo (solo `type: "video"`). */
  video?: string;
  /** Preview corto y mudo para el hover (solo video, opcional). */
  preview?: string;
}

/** Una pieza de arte. Textos en pares español / inglés. */
export interface ArtPiece {
  id: string;
  type: ArtType;
  /** Título en español. */
  title: string;
  title_en: string;
  description_es: string;
  description_en: string;
  media: ArtMedia;
  /** Año de realización, o `null` si aún no se conoce. */
  year: number | null;
  tags: readonly ArtTag[];
  /** Tamaño aproximado en cm (tatuajes). */
  sizeCm?: number;
}

/** Piezas de la galería: tatuajes, diseño y fotografía. Los videos están en `content/data/videos.ts`. */
export const artPieces: readonly ArtPiece[] = [
  {
    id: "tattoo-01",
    type: "tattoo",
    title: "Sol y mano",
    title_en: "Sun and hand",
    description_es: "Blackwork con líneas y sombreado.",
    description_en: "Blackwork with linework and shading.",
    media: { src: "/images/art/tattoo-sol-y-mano.jpg" },
    year: null,
    tags: ["blackwork"],
  },
  {
    id: "tattoo-02",
    type: "tattoo",
    title: "Calavera en llamas",
    title_en: "Flaming skull",
    description_es: "Blackwork de una calavera entre llamas.",
    description_en: "Blackwork of a skull among flames.",
    media: { src: "/images/art/tattoo-calavera-llamas.jpg" },
    year: null,
    tags: ["blackwork"],
  },
  {
    id: "tattoo-03",
    type: "tattoo",
    title: "Mano con aerosol",
    title_en: "Hand with spray can",
    description_es: "Blackwork en antebrazo.",
    description_en: "Blackwork on the forearm.",
    media: { src: "/images/art/tattoo-mano-aerosol.jpg" },
    year: null,
    tags: ["blackwork", "forearm"],
  },
  {
    id: "tattoo-04",
    type: "tattoo",
    title: "Pantera y rosas",
    title_en: "Panther and roses",
    description_es: "Tradicional a color.",
    description_en: "Traditional in color.",
    media: { src: "/images/art/tattoo-pantera-rosas.jpg" },
    year: null,
    tags: ["color"],
  },
  {
    id: "tattoo-05",
    type: "tattoo",
    title: "Sirena",
    title_en: "Mermaid",
    description_es: "Tradicional en negro con puntillismo.",
    description_en: "Traditional black with stippling.",
    media: { src: "/images/art/tattoo-sirena.jpg" },
    year: null,
    tags: ["blackwork", "forearm"],
  },
  {
    id: "tattoo-06",
    type: "tattoo",
    title: "Diablesa",
    title_en: "Devil woman",
    description_es: "Tradicional a color en antebrazo.",
    description_en: "Traditional in color on the forearm.",
    media: { src: "/images/art/tattoo-diablesa.jpg" },
    year: null,
    tags: ["color", "forearm"],
  },
  {
    id: "tattoo-07",
    type: "tattoo",
    title: "Cocodrilo (práctica)",
    title_en: "Crocodile (practice)",
    description_es: "Flash de un cocodrilo sobre piel sintética.",
    description_en: "Crocodile flash on synthetic skin.",
    media: { src: "/images/art/tattoo-cocodrilo-practica.jpg" },
    year: null,
    tags: ["blackwork"],
  },
  {
    id: "design-01",
    type: "design",
    title: "Diseño 01",
    title_en: "Design 01",
    description_es: "Pieza de diseño gráfico.",
    description_en: "Graphic design piece.",
    media: { src: "/images/art/placeholder-1.webp", width: 1000, height: 700 },
    year: null,
    tags: [],
  },
  {
    id: "photo-02",
    type: "photo",
    title: "Fotografía 02",
    title_en: "Photo 02",
    description_es: "Fotografía.",
    description_en: "Photograph.",
    media: { src: "/images/art/placeholder-2.webp", width: 960, height: 640 },
    year: null,
    tags: [],
  },
  {
    id: "design-03",
    type: "design",
    title: "Diseño 03",
    title_en: "Design 03",
    description_es: "Pieza de diseño gráfico.",
    description_en: "Graphic design piece.",
    media: { src: "/images/art/placeholder-3.webp", width: 800, height: 800 },
    year: null,
    tags: [],
  },
  {
    id: "design-04",
    type: "design",
    title: "Diseño 04",
    title_en: "Design 04",
    description_es: "Pieza de diseño gráfico.",
    description_en: "Graphic design piece.",
    media: { src: "/images/art/placeholder-4.webp", width: 700, height: 900 },
    year: null,
    tags: [],
  },
  {
    id: "photo-05",
    type: "photo",
    title: "Fotografía 05",
    title_en: "Photo 05",
    description_es: "Fotografía.",
    description_en: "Photograph.",
    media: { src: "/images/art/placeholder-5.webp", width: 720, height: 960 },
    year: null,
    tags: [],
  },
  {
    id: "design-06",
    type: "design",
    title: "Diseño 06",
    title_en: "Design 06",
    description_es: "Pieza de diseño gráfico.",
    description_en: "Graphic design piece.",
    media: { src: "/images/art/placeholder-6.webp", width: 1000, height: 720 },
    year: null,
    tags: [],
  },
];

/** Piezas de uno o varios tipos, en el orden del array. */
export function getArtPieces(...types: ArtType[]): ArtPiece[] {
  return artPieces.filter((piece) => types.includes(piece.type));
}

/** Marca o cliente. `logo` es opcional: sin él se muestra el nombre como wordmark. */
export interface Brand {
  id: string;
  /** Nombre propio (no se traduce). */
  name: string;
  /** Ruta a un logo SVG/PNG en /public/images/brands (opcional). */
  logo?: string;
}

/**
 * Marcas con las que trabajó: pasan en una cinta que se mueve sola en `/art`.
 * Sin `logo` se muestra el nombre; con `logo` (SVG/PNG/JPEG/WebP en
 * `public/images/brands/`) se muestra la imagen. El orden es el de la cinta.
 */
export const brands: readonly Brand[] = [
  { id: "esteticas-de-belleza", name: "Estéticas de belleza" },
  { id: "club-colombia", name: "Corporación Club Colombia" },
  { id: "swiss-colony", name: "Swiss Colony" },
  { id: "lyft", name: "Lyft" },
  { id: "tender-filet", name: "Tender Filet" },
  { id: "healthy-living", name: "Healthy Living" },
];
