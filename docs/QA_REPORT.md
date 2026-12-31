# QA y performance — Fase 8

Resultados del build de producción (`pnpm build` + `pnpm start`) medidos en el
entorno de desarrollo (Chromium 1243 + Lighthouse 13, 2 vCPU compartidas, fuentes
simuladas con un mock offline). Repetir en Vercel con fuentes reales antes de dar
las cifras por definitivas.

## Resumen

| Criterio | Resultado |
| --- | --- |
| Lighthouse **desktop** (8 páginas) | Performance 99–100 · Accessibility 100 · Best Practices 100 · SEO 100 |
| Lighthouse **mobile** (8 páginas, 2–3 corridas) | Accessibility / Best Practices / SEO = **100**. Performance **74–94** (mediana por página 77–94): **por debajo de 90 en 5 de 8 páginas** |
| Vitest | 5 archivos, 23 tests ✔ |
| Playwright e2e | 9 tests ✔ |
| axe (11 rutas × ES/EN × 375/1280 px) | 0 violaciones |
| 5 resoluciones (375, 768, 1024, 1440, 1920) × ES/EN × 8 rutas | 80 comprobaciones, 0 fallos (overflow horizontal, imágenes rotas, texto fuera de viewport, errores/warnings de consola, requests ≥ 400) |
| Slow 3G (400 kbps, 400 ms RTT, CPU 4×) | H1 visible ≈ 1.6 s, FCP ≈ 1.4 s, carga completa ≈ 6.5 s, 0 errores |
| Formulario | Validación y envío probados en modo **mock**. Envío real (Resend) **no probado**: no hay `RESEND_API_KEY` en este entorno |

### Lighthouse mobile por página (Performance, corridas sucesivas)

| Página | Corridas | LCP (mediana) | TBT (mediana) |
| --- | --- | --- | --- |
| `/es` | 86 · 74 · 77 | 3.6 s | 490 ms |
| `/es/about` | 86 · 85 · 82 | 3.5 s | 281 ms |
| `/es/tech` | 94 · 77 | 3.4 s | 535 ms |
| `/es/art` | 84 · 82 · 75 | 3.6 s | 525 ms |
| `/es/experience` | 87 · 88 · 81 | 2.9 s | 342 ms |
| `/es/projects` | 81 · 81 · 83 | 3.5 s | 374 ms |
| `/es/contact` | 92 · 91 | 3.0 s | 232 ms |
| `/en/projects/wifi-audit` | 93 · 78 | 3.5 s | 452 ms |

La varianza entre corridas es de ±10 puntos (misma página, mismo build). CLS 0.002 en todas.

### Por qué mobile no llega a 90 (diagnóstico honesto)

- Medido directamente en Chromium con CPU 4×, el FCP/LCP reales son ≈ 0.3–0.5 s. El
  LCP de ≈ 3.5 s que reporta Lighthouse mobile es su estimación simulada
  (Lantern) a partir del trabajo de JavaScript previo al primer paint.
- Una página estática mínima en el mismo entorno da Performance 100, así que no es
  un problema del entorno: es el costo de hidratación de React + runtime de Next.
- `next analyze`: de los ≈ 342 kB gzip de JS cliente de una página interna, **216 kB
  son Next/React**, 56 kB framer-motion (41 kB motion-dom + 15 kB), 11 kB CSS, 8 kB
  tailwind-merge, 5 kB Lenis. El código propio es despreciable.
- Desktop (sin throttling de CPU 4×) da 99–100.

### Siguientes pasos para subir mobile (no hechos)

1. Sustituir framer-motion por CSS/WAAPI en Navbar, SplitText, RotatingRoles y
   timelines (≈ −50 kB gzip y menos hidratación).
2. Medir en Vercel (fuentes reales, CDN, HTTP/2, brotli): suele puntuar bastante
   por encima del sandbox.
3. Evaluar si el preloader compensa su costo en LCP.

## Optimizaciones aplicadas

| Cambio | Efecto |
| --- | --- |
| `LazyMotion` + `m.*` con features en chunk asíncrono (13 archivos) | −~25 kB gzip del JS inicial |
| GSAP + ScrollTrigger (≈ 45 kB) cargados con `import()` tras la primera interacción | Home: 325 → ≈ 150–210 kB al cargar |
| Lenis, partículas y cursor custom diferidos hasta la primera interacción (respaldo 8 s) — `lib/use-after-interaction.ts` | Menos trabajo en hidratación; el primer render es solo gradiente |
| Zod y resolver de RHF cargados en la primera validación; `CONTACT_SUBJECTS` separado del esquema | `/contact`: 284 → 254 kB totales |
| `RevealOnScroll` reescrito con IntersectionObserver + CSS (sin framer, sin esperar al preloader) | El contenido de arriba del pliegue ya no depende del preloader ni del chunk de framer |
| `animate-page-in` ya no espera al preloader | La página se pinta detrás del overlay |
| `content-visibility: auto` + `contain-intrinsic-size: auto` en `#featured`, `#showreel`, `#experience`, `#contact-cta`, footer | Menos layout/paint inicial (no se aplica a la sección con pin de GSAP) |
| `images.formats: ["image/avif", "image/webp"]` | Todas las imágenes pasan por `next/image` con `sizes` |
| Fraunces con `preload: false` (solo se usa en `/art`) | Las 3 fuentes críticas siguen precargadas por `next/font` |
| `next/script` `afterInteractive` para Plausible, solo con `NEXT_PUBLIC_ANALYTICS_DOMAIN` | Sin analytics por defecto |
| Dependencias sin uso eliminadas: `@react-three/fiber`, `@react-three/drei`, `react-player` | No había R3F ni reproductor en el código: el video usa `<video>` nativo |
| Lightbox y partículas ya se cargaban con `dynamic` | — |

Nota sobre "R3F con `ssr:false`": el proyecto no usa three.js (las partículas son
Canvas 2D), por eso se eliminó la dependencia en lugar de cargarla dinámicamente.

## Bugs encontrados y corregidos

| # | Bug | Corrección |
| --- | --- | --- |
| 1 | Carpeta `undefined/` con capturas de un test, commiteada por accidente en la Fase 7 | Eliminada y añadida a `.gitignore` |
| 2 | El lightbox no devolvía el foco al disparador al cerrar con Escape (regresión del refuerzo de la Fase 7) | Guarda en el listener de foco + `ImageGallery` recuerda el disparador y le devuelve el foco. Cubierto por e2e |
| 3 | Dependencias huérfanas (R3F/drei/react-player) | Eliminadas |
| 4 | Selectores de tests antiguos (`h3` de DualCard, `aria-label^=`) tras cambios de la Fase 7 | Tests actualizados (no eran bugs del producto) |

## Cómo repetir

```bash
pnpm build && pnpm start -p 3115      # o E2E_BASE_URL=<preview de Vercel>
pnpm test                              # Vitest
pnpm test:e2e                          # Playwright
pnpm exec lighthouse http://localhost:3115/es --preset=desktop
pnpm exec lighthouse http://localhost:3115/es            # mobile
pnpm exec next analyze                 # composición del bundle
```

## Pendiente: QA manual que NO se pudo hacer aquí

- **Firefox y Safari (últimas 2 versiones)**, **iPhone Safari** y **Android Chrome**:
  el entorno solo tiene Chromium y el egress bloquea la descarga de Firefox/WebKit.
  Es el mayor hueco de esta fase. Revisar especialmente: `backdrop-filter`,
  `content-visibility`, `scroll-timeline`/pin de GSAP en iOS (barra de URL dinámica,
  `100dvh`) y Lenis con scroll táctil.
- Dispositivos reales y Slow 3G con DevTools de un navegador de escritorio (aquí se
  emuló por CDP con los mismos parámetros).
- Envío real con `RESEND_API_KEY`/`CONTACT_FROM` verificados en Resend.
- Fuentes reales y CDN de Vercel.
- Lectores de pantalla (NVDA/VoiceOver).
