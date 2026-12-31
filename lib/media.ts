import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { imageSize } from "image-size";

/** Dimensiones de una imagen. */
export interface ImageDimensions {
  width: number;
  height: number;
}

/** Extensiones de imagen aceptadas en cualquier ruta de contenido. */
export const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".svg"] as const;

/** Tamaño por defecto cuando no se puede leer el archivo (proporción 16:10). */
export const DEFAULT_IMAGE_SIZE: ImageDimensions = { width: 1280, height: 800 };

const cache = new Map<string, ImageDimensions | null>();

/** Ruta absoluta en disco de un archivo de `/public` (`"/images/a.jpg"` → `<proyecto>/public/images/a.jpg`). */
export function publicFilePath(src: string): string {
  return path.join(process.cwd(), "public", src.replace(/^\/+/, ""));
}

/**
 * `true` si la ruta (relativa a `/public`) existe en disco **con las mismas
 * mayúsculas y minúsculas**. Windows y macOS no distinguen `Foto.JPG` de
 * `foto.jpg`, pero Vercel (Linux) sí: una ruta mal escrita funciona en tu
 * computador y da 404 al publicar. Esta comprobación lo detecta antes.
 */
export function publicFileExists(src: string): boolean {
  let dir = path.join(process.cwd(), "public");
  for (const part of src.split("/").filter(Boolean)) {
    try {
      if (!readdirSync(dir).includes(part)) return false;
    } catch {
      return false;
    }
    dir = path.join(dir, part);
  }
  return existsSync(dir);
}

/**
 * Lee el ancho y alto reales de una imagen de `/public` (JPEG, PNG, WebP, AVIF,
 * GIF o SVG), respetando la orientación EXIF de las fotos de celular. Así no
 * hace falta escribir `width`/`height` a mano. Devuelve `null` si el archivo no
 * existe o no se puede leer (el llamador usa `DEFAULT_IMAGE_SIZE`).
 *
 * @param src - Ruta pública de la imagen, p. ej. `"/images/art/foto.jpg"`.
 * @example
 * const { width, height } = getImageSize("/images/art/foto.jpg") ?? DEFAULT_IMAGE_SIZE;
 */
export function getImageSize(src: string): ImageDimensions | null {
  if (cache.has(src)) return cache.get(src) ?? null;
  let result: ImageDimensions | null = null;
  try {
    const file = publicFilePath(src);
    if (existsSync(file)) {
      const info = imageSize(readFileSync(file));
      if (info.width && info.height) {
        // Orientaciones EXIF 5–8 giran la foto 90°: ancho y alto se intercambian.
        const rotated = typeof info.orientation === "number" && info.orientation >= 5;
        result = rotated ? { width: info.height, height: info.width } : { width: info.width, height: info.height };
      }
    }
  } catch {
    result = null;
  }
  cache.set(src, result);
  return result;
}

/** Igual que {@link getImageSize} pero con valores por defecto: úsalo cuando necesites siempre un tamaño. */
export function getImageSizeOr(src: string, fallback: ImageDimensions = DEFAULT_IMAGE_SIZE): ImageDimensions {
  return getImageSize(src) ?? fallback;
}
