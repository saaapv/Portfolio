# Accesibilidad, i18n y SEO — auditoría de la Fase 7

Objetivo: WCAG 2.1/2.2 nivel AA. Esta página resume qué se verificó, qué se
corrigió y cómo repetir las comprobaciones.

## Cómo repetir las pruebas

| Qué | Cómo |
| --- | --- |
| Paridad ES/EN | `pnpm check-i18n` (falla con claves faltantes/sobrantes, vacías, de tipo distinto o con texto idéntico sin traducir) |
| Excepciones de "idéntico" (nombres propios, marcas) | `IDENTICAL_OK` en `scripts/check-i18n.mjs` |
| axe | `@axe-core/playwright` con tags `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice` sobre las 11 rutas × ES/EN × 1280 px y 375 px |
| Lighthouse | `lighthouse <url> --only-categories=accessibility,seo,best-practices` |
| OG | `/og?locale=es&page=about` (ver abajo) |

## Decisiones de accesibilidad

- **Landmarks**: `header > nav` (con `aria-label`), un único `<main id="main">`, secciones con `aria-labelledby`, `<footer>`. Un solo `<h1>` por página; los encabezados no saltan niveles.
- **Skip link** "Saltar al contenido" es el primer tabulador de cada página y lleva a `#main`.
- **Foco visible** en todos los interactivos (`outline` 2 px del color de la línea activa).
- **Focus trap + Escape + retorno de foco**: menú móvil, modal de video (`useFocusTrap` propio) y lightbox (yet-another-react-lightbox, con refuerzo propio de Esc/foco en `GalleryLightbox`).
- **Formulario**: cada campo tiene `<label>` enlazado, `aria-invalid` + mensaje por campo, región `aria-live="polite"` para el estado y `role="alert"` para errores; el foco pasa al primer campo inválido.
- **Etiquetas accesibles**: los botones solo-icono llevan `aria-label` traducido; los botones con texto visible incluyen ese texto en su nombre accesible (WCAG 2.5.3): `ES: cambiar idioma a Español`, `<categoría>: Reproducir Video 01`.
- **Imágenes**: `alt` descriptivo traducido; las decorativas `alt=""` o `aria-hidden`.
- **Movimiento**: `prefers-reduced-motion` desactiva animaciones de scroll, parallax y cursor; el contenido queda visible.
- **Contraste**: `fg-primary` y `fg-secondary` cumplen AA; `fg-muted` (2.9:1) NO se usa en texto pequeño. Texto sobre imágenes/gradientes usa fondos ≥ 90 % opacos.
- **Orden de tabulación**: sigue el DOM, que coincide con el orden visual. Excepción documentada: las galerías masonry (CSS columns) tabulan por columna (arriba→abajo, izquierda→derecha), igual que se leen.

## i18n

- Todas las rutas existen en `/es/*` y `/en/*` (`localePrefix: "always"`); `/` redirige según cookie/`Accept-Language`.
- El toggle cambia `<html lang>`, textos, `aria-label`s, `<title>`, descripción, Open Graph y JSON-LD. Es operable con Enter/Espacio.
- No hay copy hardcodeado en componentes: todo sale de `messages/*.json` y `content/data/*`.

## SEO

- Título único por página y locale; descripción de 150–160 caracteres (proyectos: `fitDescription()` en `lib/seo.ts`).
- `canonical` + `hreflang` `es`, `en`, `x-default` en todas las páginas (`buildMetadata`) y en `sitemap.xml` (`alternates.languages`).
- Imagen OG 1200×630 dinámica por página/idioma/proyecto en `app/og/route.tsx` (`next/og`, que es `@vercel/og` integrado en Next). El texto sale de las traducciones, nunca de parámetros libres.
- JSON-LD: `Person` en la home y `ProfilePage` (con `Person`) en `/about` (`components/seo/JsonLd.tsx`).
- `robots.txt`: `Allow: /`, `Disallow: /api/`, enlace al sitemap.

## Hallazgos y correcciones

| # | Hallazgo | Corrección |
| --- | --- | --- |
| 1 | Descripciones SEO de 93–145 caracteres | Reescritas a 150–160 (14 textos) y constructor para proyectos |
| 2 | Sin imágenes OG | Ruta `/og` con `ImageResponse`, enlazada desde `buildMetadata` (og + twitter, con alt) |
| 3 | Sin `ProfilePage` en `/about` | Añadido con `Person` como `mainEntity`; `JsonLd` compartido |
| 4 | `check-i18n` no detectaba textos sin traducir | Detecta valores idénticos; corregido `about.timeline.steps.both.title` ("Engineer + Artist" en ES) |
| 5 | axe `label-content-name-mismatch`: toggle ES/EN, tiles de video y miniaturas de galería | `aria-label` ahora contiene el texto visible |
| 6 | axe `heading-order`: h1→h3 en home (DualCard), `/projects` y `/experience` | DualCard usa `h2`; `h2` sr-only con la lista en `/projects` y `/experience` |
| 7 | axe `aria-valid-attr-value`: `aria-controls` del botón de menú apuntaba a un diálogo no montado | Solo se define cuando el menú está abierto |
| 8 | Contraste de badges/subtítulos sobre imágenes de ejemplo | Fondos de badge 90 % y degradado de subtítulo más opaco |
| 9 | Lightbox: el foco pasaba por `<body>` y Esc dejaba de cerrar | Listener de Esc a nivel documento y recaptura de foco |
| 10 | Medición por píxeles: badges sobre imágenes (`/art`, tarjetas de proyecto) con 3.9–4.4:1 al filtrarse la imagen por el 10 % de transparencia | Badges con fondo sólido `bg-base` |
| 11 | Subtítulo del hero de `/art` sobre manchas de color demasiado intensas | Manchas del fondo al 10 %/10 %/5 % de opacidad |
| 12 | Lighthouse SEO 92: `canonical` apuntaba a `localhost:3000` | No es un bug de código: definir `NEXT_PUBLIC_SITE_URL` (con ella, SEO = 100) |

## Resultados (build de producción local)

| Prueba | Resultado |
| --- | --- |
| axe (wcag2a/aa, 2.1, 2.2 AA, best-practice), 11 rutas × ES/EN × 1280/375 px = 44 corridas | **0 violaciones** |
| axe `incomplete` | 44, todos `color-contrast` en texto sobre gradiente/fondo animado (axe no puede calcularlo). Verificados por muestreo de píxeles: todo ≥ 4.5:1 salvo 2 falsos positivos del muestreo en el diagrama SVG de `/tech` (el recuadro incluye un arco decorativo y partículas; el texto es `#a1a1aa` sobre `#0a0a0f` ≈ 7.6:1) |
| Lighthouse (home, about, tech, art, experience, projects, contact, proyecto) | Accessibility 100 · Best practices 100 · SEO 100 |
| Teclado (script Playwright) | Skip link primero; foco visible en todos los interactivos; sin foco en elementos ocultos; trap + Escape + retorno de foco en menú móvil, modal de video y lightbox; toggle con Enter/Espacio |
| `pnpm check-i18n` | OK; probado: falla (exit 1) al borrar `nav.about` de `en.json` |
| Escaneo de idioma (texto visible, aria-label, alt, title, meta) | Ninguna cadena en el idioma equivocado en 32 páginas |
| SEO (32 páginas) | Títulos únicos por idioma, descripción 150–160, og:image/twitter:image 200 `image/png`, canonical, hreflang es/en/x-default, Person, ProfilePage, sitemap (32 URLs, 64 alternates), robots con `Disallow: /api/` |

## Pendiente / limitaciones conocidas

- Las fuentes se probaron con un mock offline; repetir Lighthouse en Vercel con las fuentes reales.
- Lighthouse **Performance** en este sandbox (CPU por software, 4× throttling) da 63–73 (LCP ≈ 4 s, TBT 0.6–1 s). Fuera del alcance de esta fase; revisar en Vercel y, si sigue < 90, optimizar JS inicial.
- El asunto del correo de contacto (`[Portafolio] …`) está en español: es para el propietario del sitio, no para el visitante.
- Contenido de ejemplo (fotos, arte, showreel, CV) sigue siendo placeholder: reemplazarlo puede cambiar el contraste del texto superpuesto; volver a correr axe.
- El texto con gradiente (`bg-clip-text`) no puede ser medido por axe; se verificó a mano: los extremos `#38bdf8` y `#fb7185` sobre `#0a0a0f` superan 7:1.
- Pruebas manuales con lector de pantalla (NVDA/VoiceOver) no realizadas en este entorno.

---

## Checklist implementado (resumen)

- [x] Un único `<h1>` por página y jerarquía de headings sin saltos; cada `<section>` etiquetada con `aria-labelledby`.
- [x] `<html lang>` correcto por idioma; `skip-link` al contenido (`#main-content`); landmarks `header/nav/main/footer`.
- [x] Contraste AA en ambos temas de acento (tokens en `app/globals.css`).
- [x] Todo es operable con teclado; foco visible (`:focus-visible`) en cada control; sin trampas de foco.
- [x] Menú móvil, modal de video y lightbox: focus trap, Esc cierra y el foco vuelve al disparador.
- [x] Objetivos táctiles ≥ 44 px (`Button` `md`/`lg`, menú móvil).
- [x] Imágenes con `alt` descriptivo (decorativas con `alt=""`/`aria-hidden`); videos con título accesible y sin autoplay con sonido.
- [x] Formulario: `label` asociado, errores con `aria-invalid`/`aria-describedby`, estado de envío anunciado con `role="status"/"alert"`.
- [x] `prefers-reduced-motion`: se desactivan partículas, marquee, SplitText, roles rotativos, cursor, tilt y fondos animados.
- [x] Cursor personalizado solo con puntero fino; nunca oculta el cursor nativo en táctil.
- [x] Resultado: axe-core 0 violaciones; Lighthouse Accessibility 100 (ver `QA_REPORT.md`).

## Cómo mantenerla

**Antes de cada cambio**

1. Usa los componentes de `components/ui` (ya traen foco, tamaños y contraste correctos) y los **tokens** de color; no introduzcas colores sueltos. Si añades un color, comprueba contraste ≥ 4.5:1 (texto) o 3:1 (texto grande/UI).
2. Todo texto sale de `messages/` o `content/data/` y en **ambos** idiomas (`pnpm check-i18n`). El `alt` es contenido: escríbelo en los dos idiomas.
3. Usa elementos nativos (`button`, `a`, `label`) antes que `div` con `role`. Un enlace navega; un botón actúa.
4. Cada animación nueva: solo `transform`/`opacity` y con alternativa bajo `prefers-reduced-motion` (`motion-reduce:` en Tailwind o `useReducedMotion()`).
5. Diálogos/overlays nuevos: focus trap, Esc, `aria-modal`, y devolver el foco al disparador (copia el patrón de `VideoModal`/`GalleryLightbox`).
6. Verifica en 375 px: sin scroll horizontal y objetivos ≥ 44 px.

**Antes de hacer merge**

```bash
pnpm lint && pnpm typecheck && pnpm check-i18n && pnpm test
pnpm build && pnpm start -p 3115 &            # luego:
E2E_BASE_URL=http://localhost:3115 pnpm test:e2e
```

Y a mano (2 min): recorre la página nueva **solo con teclado** (Tab, Shift+Tab, Enter, Esc), activa «reducir movimiento» en el sistema operativo y prueba con un lector de pantalla (VoiceOver/NVDA) los componentes interactivos nuevos. Para axe y Lighthouse, ver «Cómo repetir las pruebas» arriba.

**Señales de regresión comunes:** heading que salta de nivel, imagen sin `alt`, botón de solo icono sin `aria-label`, color con opacidad baja sobre fondo oscuro, animación que no se detiene, foco que se pierde al cerrar un diálogo.
