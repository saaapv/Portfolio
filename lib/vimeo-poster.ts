import { cacheLife } from "next/cache";

import type { ProjectVideo } from "@/content/data/videos";
import { vimeoId } from "@/lib/vimeo";

/**
 * Portada de un video de Vimeo (miniatura), pedida a Vimeo oEmbed al construir
 * la página y guardada en caché unas horas. Devuelve `null` si Vimeo no la
 * entrega (video privado, sin conexión…): la tarjeta se ve entonces con un
 * fondo de color.
 */
async function fetchVimeoPoster(id: string, hash?: string): Promise<string | null> {
  "use cache";
  cacheLife("hours");
  try {
    const url = new URL("https://vimeo.com/api/oembed.json");
    url.searchParams.set("url", `https://vimeo.com/${id}${hash ? `/${hash}` : ""}`);
    url.searchParams.set("width", "960");
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) return null;
    const data = (await response.json()) as { thumbnail_url?: unknown };
    return typeof data.thumbnail_url === "string" && data.thumbnail_url.startsWith("https://") ? data.thumbnail_url : null;
  } catch {
    return null;
  }
}

/**
 * Completa la `poster` de los videos de Vimeo que no tienen una propia con su
 * miniatura de Vimeo. Los videos con `poster` o `file` se devuelven igual.
 *
 * @example
 * const videos = await withVimeoPosters(showcaseVideos);
 */
export async function withVimeoPosters(videos: readonly ProjectVideo[]): Promise<ProjectVideo[]> {
  return Promise.all(
    videos.map(async (video) => {
      if (video.poster || !video.vimeo) return video;
      const id = vimeoId(video.vimeo);
      const poster = id ? await fetchVimeoPoster(id, video.hash) : null;
      return poster ? { ...video, poster } : video;
    }),
  );
}
