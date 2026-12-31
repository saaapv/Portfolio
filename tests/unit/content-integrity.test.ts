import { describe, expect, it } from "vitest";

import { artPieces, brands } from "@/content/data/artGallery";
import { experienceEntries } from "@/content/data/experience";
import { projects } from "@/content/data/projects";
import { cvPath, profilePhoto, showreel } from "@/content/data/site";
import { showcaseVideos, type ProjectVideo } from "@/content/data/videos";
import { vimeoEmbedUrl } from "@/lib/vimeo";
import { IMAGE_EXTENSIONS, getImageSize, publicFileExists } from "@/lib/media";

/**
 * Detecta errores al editar `content/data/*`: archivos que no existen en
 * `/public` (comprobando también mayúsculas/minúsculas: Windows no las distingue
 * pero Vercel sí), ids o slugs repetidos y rutas con espacios.
 */
const isRemote = (src: string) => /^https?:\/\//.test(src);

function unique(values: readonly string[]) {
  return values.filter((v, i) => values.indexOf(v) !== i);
}

describe("integridad del contenido", () => {
  it("los slugs de proyectos son únicos y válidos para una URL", () => {
    const slugs = projects.map((p) => p.slug);
    expect(unique(slugs)).toEqual([]);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });

  it("los ids de proyectos, piezas de arte y experiencia son únicos", () => {
    expect(unique(projects.map((p) => p.id))).toEqual([]);
    expect(unique(artPieces.map((p) => p.id))).toEqual([]);
    expect(unique(experienceEntries.map((e) => e.id))).toEqual([]);
    expect(unique(brands.map((b) => b.id))).toEqual([]);
  });

  const referenced: Array<[string, string]> = [
    ...projects.flatMap((p) => [
      [`proyecto ${p.slug} · portada`, p.media.cover] as [string, string],
      ...p.media.gallery.map((g, i) => [`proyecto ${p.slug} · galería ${i + 1}`, g] as [string, string]),
      ...(p.media.video ? [[`proyecto ${p.slug} · video`, p.media.video] as [string, string]] : []),
    ]),
    ...artPieces.flatMap((a) => [
      [`arte ${a.id} · imagen`, a.media.src] as [string, string],
      ...(a.media.video ? [[`arte ${a.id} · video`, a.media.video] as [string, string]] : []),
      ...(a.media.preview ? [[`arte ${a.id} · preview`, a.media.preview] as [string, string]] : []),
    ]),
    ...brands.filter((b) => b.logo).map((b) => [`marca ${b.id} · logo`, b.logo as string] as [string, string]),
    ["CV (es)", cvPath.es],
    ["CV (en)", cvPath.en],
    ["showreel", showreel.src],
    ["portada del showreel", showreel.poster],
    ["foto de perfil · imagen", profilePhoto.src],
  ];

  it.each(referenced.filter(([, src]) => !isRemote(src)))("existe el archivo de %s", (_label, src) => {
    expect(src.startsWith("/"), `la ruta debe empezar con "/": ${src}`).toBe(true);
    expect(publicFileExists(src), `no existe public${src}`).toBe(true);
  });

  it("las rutas no tienen espacios", () => {
    for (const [label, src] of referenced) expect(src, label).not.toMatch(/\s/);
  });

  it("las imágenes tienen una extensión soportada y un tamaño legible", () => {
    const images = referenced.filter(([label]) => /imagen|portada|galería|logo/.test(label));
    for (const [label, src] of images) {
      const ext = src.slice(src.lastIndexOf(".")).toLowerCase();
      expect(IMAGE_EXTENSIONS as readonly string[], label).toContain(ext);
      expect(getImageSize(src), `${label}: no se pudo leer ${src}`).not.toBeNull();
    }
  });

  it("los videos de la galería tienen un link de Vimeo o un archivo, y títulos en los dos idiomas", () => {
    const lists: Array<[string, readonly ProjectVideo[]]> = [
      ["galería de videos", showcaseVideos],
      ...projects.filter((p) => p.videos).map((p) => [`proyecto ${p.slug}`, p.videos ?? []] as [string, readonly ProjectVideo[]]),
    ];
    for (const [where, videos] of lists) {
      for (const [i, v] of videos.entries()) {
        const label = `${where} · video ${i + 1}`;
        if (v.file) {
          expect(v.poster, `${label}: un mp4 propio necesita poster`).toBeTruthy();
          expect(publicFileExists(v.file), `${label}: no existe public${v.file}`).toBe(true);
          expect(publicFileExists(v.poster ?? ""), `${label}: no existe public${v.poster}`).toBe(true);
        } else {
          expect(v.vimeo && vimeoEmbedUrl(v.vimeo, v.hash), `${label}: link de Vimeo no válido`).toBeTruthy();
        }
        expect(v.title_es.trim(), `${label}: falta el título en español`).not.toBe("");
        expect(v.title_en.trim(), `${label}: falta el título en inglés`).not.toBe("");
      }
    }
  });
});
