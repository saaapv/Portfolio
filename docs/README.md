# Portafolio de Santiago Pantoja — documentación

Sitio bilingüe (ES/EN) de **Santiago Pantoja**, ingeniero de sistemas y artista
(Medellín, Colombia). Esta guía es el punto de entrada: qué es el proyecto, con qué
está hecho, cómo correrlo en local y dónde está cada cosa.

> **Meta de esta guía:** que alguien que clona el repositorio por primera vez lo
> tenga corriendo y haya editado un texto en **menos de 15 minutos** (ver
> [Empezar en 10 minutos](#empezar-en-10-minutos)).

## Índice de la documentación

| Documento | Para qué |
| --- | --- |
| **este archivo** | Visión general, stack, estructura, comandos, decisiones de arquitectura |
| [`CONTENT_EDITING.md`](./CONTENT_EDITING.md) | **Editar contenido sin tocar componentes**: textos, proyectos, piezas de arte, CV, showreel, imágenes, traducciones |
| [`COMPONENTS.md`](./COMPONENTS.md) | Catálogo de componentes con props y ejemplos |
| [`DEPLOY.md`](./DEPLOY.md) | Deploy en Vercel, variables de entorno, dominio propio y Resend |
| [`ACCESSIBILITY.md`](./ACCESSIBILITY.md) | Auditoría WCAG AA, checklist y cómo mantenerla |
| [`QA_REPORT.md`](./QA_REPORT.md) | Resultados de Lighthouse, tests y bugs corregidos |
| [`../.env.example`](../.env.example) | Todas las variables de entorno, comentadas |

---

## Qué es y la filosofía «DUAL»

Santiago trabaja en dos mundos que normalmente no comparten página: **ingeniería**
(desarrollo web, ciberseguridad, redes, soporte IT) y **arte** (edición de video,
diseño, fotografía, tatuaje, motion). El sitio no los separa en dos portafolios:
los presenta como **un solo perfil con dos lenguajes**.

Esa idea se traduce en decisiones concretas de diseño y código:

| | Línea **Ingeniero** | Línea **Artista** |
| --- | --- | --- |
| Color | cyan `#38bdf8` / índigo `#6366f1` | coral `#fb7185` / rosa `#f472b6` |
| Tipografía | Space Grotesk (títulos) + JetBrains Mono (etiquetas) | Fraunces *itálica* (acentos) |
| Textura | rejilla «blueprint», escaneo, esquinas técnicas | manchas orgánicas que respiran |
| Sección | `/tech` | `/art` |
| Token en Tailwind | `accent-engineer`, `accent-engineer-2` | `accent-artist`, `accent-artist-2` |

- **Gradiente firma** (`--grad-dual`: cyan → coral) = las dos líneas juntas. Aparece en el logo, el botón principal y los textos destacados.
- **`DualIdentity`** (home) es la escena central: dos tarjetas, Ingeniero y Artista, se acercan con el scroll (GSAP ScrollTrigger con pin) hasta fundirse en el mensaje «Un solo perfil, dos lenguajes».
- Los proyectos tienen categoría `dev` · `art` · `mixed`; la categoría decide el color del glow y el tema de su página de detalle (`components/projects/projectTheme.ts`).
- Todos los colores, espacios y fuentes son **tokens** en `app/globals.css` (variables CSS) expuestos como utilidades en `tailwind.config.ts`. No hay colores sueltos en los componentes.

Reglas del proyecto (se mantienen en cualquier cambio):

1. **Sin copy hardcodeado**: todo texto visible sale de `messages/*.json` o de `content/data/*.ts`.
2. **TypeScript estricto**, componentes de menos de ~200 líneas, JSDoc en cada export.
3. **Accesibilidad AA** y diseño **mobile-first** desde 375 px.
4. **Respetar `prefers-reduced-motion`**; solo se anima `transform` y `opacity`.
5. Commits convencionales (`feat:`, `fix:`, `docs:`…).

---

## Stack

Versiones instaladas (las de `pnpm-lock.yaml`):

| Capa | Tecnología | Versión |
| --- | --- | --- |
| Framework | **Next.js** (App Router, Turbopack, `cacheComponents`) | 16.4.3 |
| UI | **React** | 19.3.0 |
| Lenguaje | **TypeScript** (`strict`) | 5.9.3 |
| Estilos | **Tailwind CSS** (+ `@tailwindcss/turbopack`) | 4.3.3 |
| Variantes de componentes | class-variance-authority · clsx · tailwind-merge · `@radix-ui/react-slot` | 0.7.1 · 2.1.1 · 3.7.0 · 1.5.0 |
| Animación | **Framer Motion** (`LazyMotion`) · **GSAP** + ScrollTrigger | 14.6.0 · 3.15.0 |
| Scroll suave | **Lenis** | 1.3.27 |
| i18n | **next-intl** (rutas `/es` y `/en`) | 4.14.9 |
| Formularios | **React Hook Form** + **Zod** + `@hookform/resolvers` | 7.91.0 · 4.6.7 · 6.0.0 |
| Correo | **Resend** | 6.34.1 |
| Lightbox | **yet-another-react-lightbox** | 3.32.2 |
| Iconos | lucide-react | 1.61.0 |
| Imágenes OG | `next/og` (`ImageResponse`, el motor de `@vercel/og` incluido en Next) | — |
| Tests | **Vitest** · **Playwright** | 5.0.5 · 1.64.1 |
| Lint | ESLint + `eslint-config-next` | 9.39.5 · 16.4.3 |
| Gestor de paquetes | **pnpm** | 10.28.0 |
| Runtime | Node.js | ≥ 20.9 (desarrollado con 22) |
| Deploy | Vercel | — |

> **Next.js 16 no es el de tu memoria.** Hay cambios de API respecto a versiones
> anteriores (`proxy.ts` en lugar de `middleware.ts`, `params` asíncronos,
> `cacheComponents`, tipos `PageProps<…>`). Antes de tocar rutas, metadata o caché,
> lee la guía correspondiente en `node_modules/next/dist/docs/` (el archivo
> `AGENTS.md` de la raíz lo recuerda).

---

## Empezar en 10 minutos

Requisitos: **Node ≥ 20.9** y **pnpm** (`corepack enable` o `npm i -g pnpm`).

```bash
# 1. Clonar e instalar (≈ 1–3 min)
git clone <url-del-repositorio> portfolio-santiago
cd portfolio-santiago
pnpm install

# 2. Variables de entorno (todas opcionales en local)
cp .env.example .env.local

# 3. Servidor de desarrollo
pnpm dev
# → http://localhost:3000  (redirige a /es)
```

Qué deberías ver: la home en español; el botón **EN** (arriba a la derecha) cambia a
`/en`. Sin `RESEND_API_KEY` el formulario de contacto funciona en **modo mock**
(valida y responde «mensaje enviado» sin mandar correo).

**Primera edición (2 min):** abre `messages/es.json`, cambia `hero.bio`, guarda: la
home se actualiza sola. Repite en `messages/en.json` y corre `pnpm check-i18n`.

Para el resto de ediciones (proyectos, arte, CV, showreel…) ve a
[`CONTENT_EDITING.md`](./CONTENT_EDITING.md).

### Verificar que todo está bien

```bash
pnpm typecheck && pnpm lint && pnpm check-i18n && pnpm test
```

Los e2e necesitan un build: `pnpm build && pnpm exec playwright install chromium && pnpm test:e2e`.

---

## Scripts

| Comando | Qué hace |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo (Turbopack) en `:3000` |
| `pnpm build` | Build de producción |
| `pnpm start` | Sirve el build (`-p 3115` para otro puerto) |
| `pnpm lint` | ESLint (`eslint-config-next`: core-web-vitals + TypeScript) |
| `pnpm typecheck` | `next typegen && tsc --noEmit` (genera primero los tipos `PageProps` de las rutas; sin ese paso un clon limpio falla) |
| `pnpm check-i18n` | Compara `messages/es.json` ↔ `en.json`. **Falla (exit 1)** si falta una clave, sobra, está vacía, cambia de tipo o una frase quedó idéntica en ambos idiomas (traducción olvidada). Nombres propios válidos: lista `IDENTICAL_OK` en `scripts/check-i18n.mjs` |
| `pnpm test` | Vitest, una pasada (`test:watch` para modo interactivo): `buildMetadata`, `cn`/`pick`, esquema de contacto, rate limit y `check-i18n` |
| `pnpm test:e2e` | Playwright contra el build (levanta `pnpm start -p 3115`). Cubre navegación, toggle ES/EN, descarga de CV, formulario y lightbox. Con `E2E_BASE_URL=<url>` apunta a un servidor ya levantado (p. ej. un preview de Vercel) |

---

## Estructura de carpetas

```
portfolio-santiago/
├── app/                      Rutas (App Router)
│   ├── layout.tsx            Layout raíz (mínimo; el real está en [locale])
│   ├── globals.css           ★ Tokens de diseño (colores, fuentes) + utilidades CSS
│   ├── sitemap.ts · robots.ts   sitemap.xml (con hreflang) y robots.txt (bloquea /api/)
│   ├── og/route.tsx          Imagen Open Graph dinámica: /og?locale=es&page=about
│   ├── api/contact/route.ts  POST del formulario (Zod + honeypot + rate limit + Resend)
│   └── [locale]/             Todo el sitio, bajo /es y /en
│       ├── layout.tsx        <html lang>, fondo, navbar, <main>, footer, skip-link
│       ├── template.tsx      Preloader + transición de página
│       ├── page.tsx          Home
│       ├── about · tech · art · experience · contact
│       ├── projects/         Listado y projects/[slug] (detalle)
│       ├── not-found.tsx · [...rest]/   404 localizado
├── components/
│   ├── ui/                   Primitivas: Button, Card, Badge, Container, SectionWrapper, Tabs, CvDownloadButton
│   ├── layout/               Navbar, MobileMenu, Footer, LanguageToggle, fondo animado, scroll suave
│   ├── sections/             Secciones de la home y bloques de página (Hero, DualIdentity, ProjectCard…)
│   ├── animations/           RevealOnScroll, SplitText, Marquee
│   ├── media/                VideoPlayer, VideoModal, ImageGallery, GalleryLightbox
│   ├── projects · tech · art · about · experience · contact/   Piezas específicas de cada página
│   ├── effects/              Preloader, KonamiRain (easter egg)
│   └── seo/                  JsonLd
├── content/data/             ★ Datos con tipos estrictos (lo que más vas a editar)
│   ├── projects.ts           Proyectos
│   ├── artGallery.ts         Piezas de /art (tatuajes, video, diseño, foto)
│   ├── experience.ts         Trayectoria + hitos de la home
│   ├── skills.ts · aboutTools.ts   Habilidades y herramientas
│   └── site.ts               Contacto, redes, rutas de CV/showreel, navegación
├── messages/                 ★ Textos de la interfaz: es.json y en.json
├── lib/                      Utilidades: i18n, seo, localized (pick), fuentes, hooks, rate-limit, esquema de contacto
├── public/                   Archivos estáticos (cada subcarpeta tiene un README.txt)
│   ├── cv/ · videos/ · images/{art,brands,profile,projects}/
├── scripts/check-i18n.mjs    Validador de traducciones
├── proxy.ts                  Detección de idioma (/ → /es) y 404 real para slugs inexistentes
├── tests/unit/               Vitest
├── e2e/                      Playwright
├── docs/                     Esta documentación (+ screenshots/)
└── .env.example              Variables de entorno
```

★ = los tres lugares donde se edita el contenido del sitio.

### Cómo viaja un dato hasta la pantalla

```
content/data/projects.ts ──┐                        ┌─> /projects (listado)
  (textos _es / _en)       ├─> pick(locale, es, en) ├─> /projects/<slug>
messages/{es,en}.json ─────┘   (lib/localized.ts)   ├─> home (destacados) · /tech
                                                    ├─> sitemap.xml · imagen OG
                                                    └─> proxy.ts (404 de slugs inválidos)
```

- **Textos de interfaz** (menús, botones, títulos de sección, SEO): `messages/*.json`, leídos con `useTranslations()` / `getTranslations()`. Las claves están tipadas desde `es.json` (`global.d.ts`): una clave inexistente es un error de TypeScript.
- **Contenido** (proyectos, arte, experiencia): `content/data/*.ts`, con pares `campo` / `campo_en` y el helper `pick(locale, es, en)`.
- **Datos que no son copy** (email, redes, rutas de archivos): `content/data/site.ts`.

---

## Decisiones de arquitectura que conviene conocer

- **i18n con prefijo siempre** (`/es/...`, `/en/...`, `localePrefix: "always"`): cada página tiene su URL por idioma, `canonical` y `hreflang` (`es`, `en`, `x-default` → español). `/` redirige según cookie o `Accept-Language`.
- **404 reales**: con `cacheComponents` un `notFound()` tardío respondería 200, así que `proxy.ts` reescribe los slugs de proyecto desconocidos a una ruta inexistente y la captura `[...rest]` renderiza el 404 localizado con estado HTTP 404.
- **SEO**: `lib/seo.ts → buildMetadata()` genera título, descripción (150–160 caracteres), canonical, hreflang, Open Graph y Twitter para cada página; `app/og/route.tsx` dibuja la imagen 1200×630 con el texto de las traducciones (nunca de parámetros libres). JSON-LD: `Person` (home) y `ProfilePage` (`/about`).
- **Rendimiento**: Framer Motion con `LazyMotion` (`m.*`); GSAP, Lenis, partículas y cursor custom se cargan tras la **primera interacción** (`lib/use-after-interaction.ts`); Zod se carga en la primera validación del formulario; `content-visibility: auto` en secciones largas; imágenes siempre con `next/image` (AVIF/WebP). Detalle y cifras en [`QA_REPORT.md`](./QA_REPORT.md).
- **Animaciones** — solo `transform` y `opacity` en lo continuo o ligado al scroll; `will-change` solo mientras algo se anima. Con `prefers-reduced-motion` desaparecen partículas, marquee, SplitText, roles rotativos, cursor, tilt y fondos animados; queda un fade de página.
- **Preloader** (`components/effects/Preloader.tsx`): contador 0→100 en 600 ms, **una vez por sesión** (`sessionStorage`, clave `preloader-seen`). No bloquea: el contenido ya está en el HTML y el overlay no captura clics. Para quitarlo del todo, borra `<Preloader />` de `app/[locale]/template.tsx`.
- **Easter egg** 🎮: el código Konami (↑ ↑ ↓ ↓ ← → ← → B A) fuera de un campo de texto lanza 5 s de lluvia de partículas. Código en `components/effects/KonamiRain.tsx`; para quitarlo, borra `<KonamiRain />` de `components/layout/LazyEffects.tsx`.
- **Formulario**: `POST /api/contact` valida con el mismo esquema Zod que el cliente (`lib/contact-schema.ts`), descarta bots con un honeypot (`website`) y limita a 5 envíos / 10 min por IP (en memoria: por instancia en serverless; para algo más estricto usa Upstash o Vercel WAF). Sin `RESEND_API_KEY` responde en modo mock.

---

## Contenido de ejemplo y datos pendientes

Hoy el sitio usa **contenido de ejemplo** que Santiago debe reemplazar (cada carpeta de
`public/` tiene un `README.txt` con instrucciones; la guía completa es
[`CONTENT_EDITING.md`](./CONTENT_EDITING.md)):

| Qué | Dónde | Estado |
| --- | --- | --- |
| CV (ES/EN) | `public/cv/` | PDF de ejemplo generados con el contenido del sitio |
| Showreel | `public/videos/` + `showreel` en `site.ts` | video de ejemplo (`isPlaceholder: true`) |
| Foto de perfil | `public/images/profile/placeholder.webp` | imagen de ejemplo |
| Portadas y galerías de proyectos | `public/images/projects/` | placeholders |
| Piezas de arte | `public/images/art/` + `artGallery.ts` | placeholders |
| Logos de marcas | `public/images/brands/` | vacío (se muestra el nombre) |

Datos que hay que confirmar con Santiago:

- **Usuario de GitHub** (`site.ts → social.github`): inferido de `saaapv.github.io`, es un supuesto.
- **Fechas, ciudad y modalidad** de cada etapa de `experience.ts`: hoy `null` (no se muestran).
- **Textos de ejemplo**: logros de experiencia, reto/solución/resultado de cada proyecto y la lista de skills. Los hallazgos WPA/WPA2/WPA3 de `/tech` describen el comportamiento conocido de cada protocolo, **no** los resultados medidos de la tesis.
- **Certificación VIPRI**: confirmar el nombre exacto.
- **Idiomas del CV de ejemplo**: se asumió español nativo e inglés B2.
- **`RESEND_API_KEY`** y **`NEXT_PUBLIC_SITE_URL`** para producción (ver [`DEPLOY.md`](./DEPLOY.md)).

---

## Estado de la entrega (v1.0.0) y decisiones de último minuto

- **Release v1.0.0** etiquetada en git. El build de producción compila sin errores; las únicas rutas dinámicas son `/api/contact` y `/og`.
- **El deploy a Vercel NO se ejecutó desde el entorno de desarrollo** (sin credenciales de Vercel/GitHub ni acceso de red a esos servicios). Lo hace Santiago siguiendo [`DEPLOY.md`](./DEPLOY.md) (≈ 15 min): subir el repo a GitHub, importarlo en Vercel y definir `NEXT_PUBLIC_SITE_URL` y `RESEND_API_KEY`.
- Por eso quedan **pendientes de verificar en producción**: Lighthouse sobre la URL pública, envío real de correos con Resend y la vista previa Open Graph en LinkedIn/X. Los pasos están en el checklist de `DEPLOY.md` (sección 6).
- Analítica: el sitio incluye Plausible opcional (`NEXT_PUBLIC_ANALYTICS_DOMAIN`). Vercel Analytics se activa desde el panel de Vercel (Analytics → Enable) y no requiere código propio en el sitio.
- `.gitignore` ignora `.env*` (salvo `.env.example`), `node_modules`, `.next`, `.vercel`, resultados de tests y `next-env.d.ts`.
