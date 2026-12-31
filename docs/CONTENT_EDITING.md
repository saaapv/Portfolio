# Cómo editar el contenido

Guía para **Santiago** (o cualquiera) que quiera cambiar textos, proyectos, piezas de
arte, CV, showreel o imágenes **sin tocar componentes**.

Todo el contenido vive en cuatro lugares:

| Qué | Dónde |
| --- | --- |
| Textos de la interfaz (menús, títulos, botones, SEO, formulario…) | `messages/es.json` y `messages/en.json` |
| Proyectos | `content/data/projects.ts` |
| Piezas de arte | `content/data/artGallery.ts` |
| Experiencia, habilidades, herramientas | `content/data/experience.ts`, `skills.ts`, `aboutTools.ts` |
| Email, teléfono, redes, rutas de CV/showreel, menú | `content/data/site.ts` |
| Archivos (CV, video, imágenes) | `public/` |

**Flujo de trabajo para cualquier cambio:**

```bash
pnpm dev                  # ver el cambio en http://localhost:3000
pnpm check-i18n           # ¿ES y EN siguen iguales?
pnpm typecheck            # ¿los datos tienen el formato correcto?
git commit -am "content: …" && git push   # Vercel despliega solo
```

> TypeScript es tu red de seguridad: si olvidas un campo obligatorio o escribes un
> valor inválido (una categoría que no existe, un tag desconocido) el editor y
> `pnpm typecheck` lo marcan antes de publicar.

---

## 1. Editar textos de la interfaz

Los textos están en `messages/es.json` (español, la fuente) y `messages/en.json`
(inglés). Tienen **la misma estructura**: busca la frase en español, copia su
ruta y edita el mismo campo en inglés.

```jsonc
// messages/es.json
"hero": {
  "bio": "Ingeniero de sistemas y artista en Medellín…"   // ← edita aquí
}
// messages/en.json
"hero": {
  "bio": "Systems engineer and artist in Medellín…"       // ← y aquí
}
```

Reglas:

- **Edita siempre ambos archivos** y corre `pnpm check-i18n`. Falla si falta una clave, sobra, está vacía o si una frase quedó **idéntica** en ES y EN (señal de traducción olvidada).
- Si una frase es legítimamente igual en ambos idiomas (un nombre propio), agrégala a `IDENTICAL_OK` en `scripts/check-i18n.mjs`.
- Los textos con variables usan llaves: `"Hola, {name}"` → conserva `{name}` en ambos idiomas.
- Largo del SEO: `metadata.*.description` debe tener **150–160 caracteres** (Google corta lo demás).
- **No cambies los nombres de las claves** (lo que está a la izquierda de `:`) sin cambiarlos también en el código: están tipados y TypeScript marcará el error.

### Agregar una clave nueva

1. Agrégala en `messages/es.json` **y** `messages/en.json` con la misma ruta.
2. Úsala en el componente: `const t = useTranslations("seccion"); t("miClave")` (servidor async: `await getTranslations("seccion")`).
3. `pnpm typecheck` (los tipos salen de `es.json`) y `pnpm check-i18n`.

---

## 2. Agregar un proyecto (paso a paso)

Los proyectos están en el array `projects` de `content/data/projects.ts`. Cada uno
genera automáticamente: una tarjeta en `/projects`, su página `/projects/<slug>`,
su entrada en el `sitemap.xml`, su imagen Open Graph y (si es `featured`) un lugar
en la home.

**Paso 1 — Imágenes.** Copia a `public/images/projects/` una portada y 2–4 imágenes
de galería, **1280×800 px (16:10)**, `.webp` o `.jpg`, idealmente < 200 KB cada una.

```
public/images/projects/mi-proyecto-cover.webp
public/images/projects/mi-proyecto-1.webp
public/images/projects/mi-proyecto-2.webp
```

**Paso 2 — Slug.** `slug` es texto libre (minúsculas y guiones) y se vuelve la URL. Ya no hay que registrarlo en un tipo; `slug` e `id` deben ser únicos (lo verifica `tests/unit/content-integrity.test.ts`). Las imágenes pueden ser `.jpg`, `.jpeg`, `.png`, `.webp` o `.avif`: el tamaño se lee del archivo y se sirven optimizadas (`lib/media.ts`).

**Paso 3 — Agregar la entrada** al array `projects` (copia una existente y cambia los valores):

```ts
{
  id: "mi-proyecto",                       // único
  slug: "mi-proyecto",                     // = URL /projects/mi-proyecto
  title: "Mi proyecto",                    // título en español
  title_en: "My project",
  category: "dev",                         // "dev" | "art" | "mixed" → color y filtro
  description_es: "Una frase corta (tarjeta y SEO).",
  description_en: "One short sentence (card and SEO).",
  challenge_es: "¿Qué problema había?",   challenge_en: "What was the problem?",
  solution_es:  "¿Qué hiciste?",           solution_en:  "What did you do?",
  result_es:    "¿Qué resultó?",           result_en:    "What was the outcome?",
  stack: ["Next.js", "TypeScript"],        // nombres propios, no se traducen
  stackTags: ["web"],                      // opcional: filtro de /tech ("web" | "security" | "ecommerce")
  media: {
    cover: "/images/projects/mi-proyecto-cover.webp",
    gallery: [
      "/images/projects/mi-proyecto-1.webp",
      "/images/projects/mi-proyecto-2.webp",
    ],
    // video: "/videos/mi-proyecto.mp4",    // opcional: preview en hover + video del detalle
  },
  links: { repo: "https://github.com/…", demo: "https://…" },   // o {} si no hay
  featured: false,                         // true = aparece en "Proyectos destacados" de la home
  sample: false,                           // false = contenido real (quita el aviso de "ejemplo")
},
```

**Paso 4 — Verificar.**

```bash
pnpm typecheck     # campos faltantes o slug sin registrar
pnpm dev           # http://localhost:3000/es/projects/mi-proyecto
```

Notas:
- El **orden** del array es el orden en pantalla; los `featured: true` aparecen en la home en ese orden (se recomiendan 3–4).
- Un slug que no exista devuelve un **404 real** (lo gestiona `proxy.ts` a partir de este array; no hay que tocarlo).
- Para **editar** un proyecto, cambia sus campos; para **quitarlo**, borra la entrada (y su slug del tipo).
- Las imágenes de la galería usan el texto alternativo del proyecto: escribe un `title` descriptivo.

---

## 3. Agregar una pieza de arte (paso a paso)

Las piezas están en el array `artPieces` de `content/data/artGallery.ts`. El `type` decide
en qué galería de `/art` aparece: `tattoo`, `video`, `design` o `photo`.

**Paso 1 — Archivo.** Copia la imagen a `public/images/art/` (`.webp` o `.jpg`, < 300 KB) y
anota su **ancho y alto reales** en píxeles (evita saltos de layout).

**Paso 2 — Agregar la entrada** (copia una del mismo `type`):

```ts
{
  id: "tattoo-09",                          // único
  type: "tattoo",                           // "tattoo" | "video" | "design" | "photo"
  title: "Rosa fineline",                   // español
  title_en: "Fineline rose",
  description_es: "Fineline en antebrazo, 12 cm.",
  description_en: "Fineline on the forearm, 12 cm.",
  media: { src: "/images/art/tattoo-09.jpg" },     // width/height opcionales: se leen del archivo
  year: 2026,                               // o null
  tags: ["fineline", "forearm"],            // texto libre
  sizeCm: 12,                               // opcional, solo tatuajes
},
```

**Para un video** (`type: "video"`): `media.src` es la miniatura (imagen),
`media.video` el mp4 completo (`public/videos/`, H.264, < 30 MB) y `media.preview` un clip
corto y **mudo** (3–5 s, < 1 MB) que se reproduce al pasar el cursor (opcional).

```ts
media: {
  src: "/images/art/video-07.jpg",
  video: "/videos/video-07.mp4",
  preview: "/videos/video-07-preview.mp4",
},
```

**Tags:** `ArtTag` es texto libre. Si existe `art.tags.<tag>` en `messages/*.json` se muestra traducido; si no, se muestra literal. Para traducir uno nuevo, agrégalo a `art.tags` en ambos idiomas.

**Paso 3 — Verificar:** `pnpm typecheck` y abre `http://localhost:3000/es/art`.
Para quitar una pieza, borra su entrada. El orden del array es el orden en pantalla.

---

## 4. Reemplazar el CV

1. Exporta tu CV a PDF, uno por idioma.
2. Cópialos a `public/cv/` con **estos nombres exactos** (sobrescribe los de ejemplo):
   - `Santiago-Pantoja-CV-ES.pdf`
   - `Santiago-Pantoja-CV-EN.pdf`
3. Listo: los botones «Descargar CV» (navbar, hero, `/about`, `/experience`) sirven el PDF del idioma activo.

Si prefieres otro nombre, cámbialo también en `cvPath` de `content/data/site.ts`. Mantén
cada PDF por debajo de ~2 MB.

---

## 5. Reemplazar el showreel

1. Exporta el video: **MP4, H.264 + AAC, 1080p o 720p, < 30 MB** (Vercel sirve estáticos de hasta 100 MB, pero el sitio carga mejor con archivos pequeños).
2. Cópialo a `public/videos/showreel.mp4`.
3. Reemplaza la portada (`public/images/showreel-poster.jpg`, 1280×720).
4. En `content/data/site.ts`:

```ts
export const showreel = {
  src: "/videos/showreel.mp4",
  poster: "/images/showreel-poster.webp",
  isPlaceholder: false,          // ← oculta el aviso «video de ejemplo»
} as const;
```

El video **no** se descarga hasta que la persona lo reproduce (`preload="none"`) y se abre
en un modal con teclado (Esc cierra, el foco vuelve al botón).

---

## 6. Reemplazar imágenes

Cada subcarpeta de `public/images/` tiene un `README.txt` con medidas. Resumen:

| Imagen | Archivo | Medidas |
| --- | --- | --- |
| Foto de perfil (`/about`) | `public/images/profile/placeholder.webp` (reemplázala conservando el nombre) | 4:5, mín. 800×1000 |
| Portadas y galerías de proyectos | `public/images/projects/` | 1280×800 (16:10) |
| Piezas de arte | `public/images/art/` | cualquier proporción, ancho/alto reales en `artGallery.ts` |
| Logos de marcas (marquee de `/art`) | `public/images/brands/` | SVG o PNG con fondo transparente |
| Portada del showreel | `public/images/showreel-poster.jpg` | 1280×720 |

Consejos:
- **Formato:** `.webp` (o `.jpg`). Next.js lo convierte a AVIF/WebP y genera tamaños responsive.
- **Peso:** comprime antes de subir (< 200–300 KB; [squoosh.app](https://squoosh.app) sirve).
- Si **cambias el nombre** de un archivo, actualiza la ruta en el `.ts` correspondiente; si conservas el nombre, no hay que tocar código.
- El texto alternativo (`alt`) sale de los títulos/descripciones de los datos y de `messages/`; mantenlos descriptivos.

---

## 7. Agregar una traducción nueva (tercer idioma)

> **Aviso honesto:** el sitio está diseñado para **dos** idiomas (ES/EN). Un tercero es
> posible pero **no es solo copiar un JSON**: el contenido de `content/data/*.ts` está
> escrito en pares `_es` / `_en` y el helper `pick()` devuelve inglés para cualquier idioma
> distinto de `es`. Calcula **medio día de trabajo** para, p. ej., portugués (`pt`).

Pasos (ejemplo `pt`):

1. **Routing** — `lib/i18n.ts`: agrega `"pt"` a `locales` de `defineRouting`. El tipo `Locale` se actualiza solo y TypeScript marcará dónde falta algo.
2. **Mensajes** — copia `messages/en.json` a `messages/pt.json` y traduce todo. Comprueba que `lib/i18n-request.ts` carga `messages/${locale}.json`.
3. **Contenido** (`content/data/*.ts`): para cada par `campo_es`/`campo_en` hay que agregar `campo_pt` (tipos incluidos) y extender `pick()` en `lib/localized.ts` para que lo elija. Archivos afectados: `projects.ts`, `artGallery.ts`, `experience.ts`, `skills.ts`, `aboutTools.ts`.
4. **CV** — agrega `pt` a `cvPath` en `site.ts` (el tipo `Record<Locale, …>` lo exige) y el PDF en `public/cv/`.
5. **Selector de idioma** — `components/layout/LanguageToggle.tsx` es un botón ES/EN (alterna entre dos). Con tres idiomas conviértelo en un menú.
6. **SEO** — `lib/seo.ts` y `app/sitemap.ts` generan `hreflang` a partir de `locales`; revísalos. `app/og/route.tsx` valida el idioma contra la lista.
7. **Script de i18n** — `scripts/check-i18n.mjs` compara solo ES↔EN: agrega `pt` a su lista de destinos.
8. **Verifica:** `pnpm typecheck && pnpm lint && pnpm check-i18n && pnpm test && pnpm build`.

---

## 8. Otros datos que se editan a menudo

| Cambio | Archivo y campo |
| --- | --- |
| Email, teléfono, LinkedIn, GitHub | `content/data/site.ts → siteConfig` |
| Remitente del correo del formulario | variable de entorno `CONTACT_FROM` (ver [`DEPLOY.md`](./DEPLOY.md)) |
| Experiencia (trayectoria completa) | `content/data/experience.ts` (fechas, ciudad y modalidad hoy son `null` y no se muestran: complétalos) |
| Experiencias en el timeline de la home | `showOnHome: true` + `summary_es/en` en cada entrada de `experience.ts` |
| Listas de contenido (roles, etiquetas, historia, filosofía, trayectoria, proceso, formación, metodología, conclusiones) | `content/data/profile.ts` |
| Mostrar/ocultar secciones | `sections` en `content/data/site.ts` |
| Habilidades (marquee y `/tech`) | `content/data/skills.ts` |
| Herramientas de `/about` | `content/data/aboutTools.ts` |
| Enlaces del menú | `navItems` en `site.ts` (+ `nav.<key>` en `messages/`) |
| Colores y fuentes | variables CSS en `app/globals.css` (no hay colores sueltos en componentes) |
| Quitar el preloader | borra `<Preloader />` de `app/[locale]/template.tsx` |

---

## Checklist de datos pendientes (de ejemplo → reales)

- [ ] Reemplazar CV ES/EN (`public/cv/`)
- [ ] Showreel real + `isPlaceholder: false`
- [ ] Foto de perfil
- [ ] Portadas/galerías de proyectos y `sample: false` en cada uno
- [ ] Piezas de arte reales
- [ ] Logos de marcas (opcional)
- [ ] Confirmar usuario de GitHub, certificación VIPRI y fechas de experiencia
- [ ] Revisar con Santiago los textos de ejemplo (logros, retos/soluciones/resultados)
- [ ] `NEXT_PUBLIC_SITE_URL` y `RESEND_API_KEY` en Vercel
