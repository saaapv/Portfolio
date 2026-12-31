/** Extrae el número de un video de Vimeo desde un número o un link (`vimeo.com/123`, `vimeo.com/manage/videos/123`, `player.vimeo.com/video/123`). */
export function vimeoId(input: string): string | null {
  const value = input.trim();
  if (/^\d+$/.test(value)) return value;
  const match = value.match(/vimeo\.com\/(?:manage\/videos\/|video\/|channels\/[^/]+\/|groups\/[^/]+\/videos\/)?(\d+)/);
  return match ? match[1] : null;
}

/**
 * URL del reproductor incrustado de Vimeo. `dnt=1` evita el seguimiento y
 * `autoplay` lo reproduce al abrirse (úsalo solo tras un clic de la persona).
 * Devuelve `null` si no se reconoce el video.
 */
export function vimeoEmbedUrl(input: string, hash?: string, autoplay = false): string | null {
  const id = vimeoId(input);
  if (!id) return null;
  const params = new URLSearchParams({ dnt: "1" });
  if (hash) params.set("h", hash);
  if (autoplay) params.set("autoplay", "1");
  return `https://player.vimeo.com/video/${id}?${params.toString()}`;
}
