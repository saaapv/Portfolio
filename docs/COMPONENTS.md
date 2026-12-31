# Catálogo de componentes

Referencia de los componentes públicos. Cada uno tiene además JSDoc (propósito, props y
`@example`) en su archivo: pasa el cursor sobre él en el editor.

**Convenciones**

- Los componentes **no contienen copy**: reciben textos ya traducidos por props o los leen con `useTranslations()`.
- Los marcados *(servidor)* son Server Components; *(cliente)* llevan `"use client"` porque usan estado, efectos o animación.
- Los colores son tokens (`accent-engineer`, `accent-artist`, `bg-grad-dual`…); nunca valores sueltos.
- Los ejemplos son mínimos y asumen `import { Link } from "@/lib/i18n"` cuando hay enlaces (el `Link` de next-intl añade el prefijo de idioma).

Índice: [Button](#button) · [Card](#card) · [Badge](#badge) · [SectionWrapper](#sectionwrapper) · [Navbar](#navbar) · [Footer](#footer) · [Hero](#hero) · [DualIdentity](#dualidentity) · [ProjectCard](#projectcard) · [VideoPlayer](#videoplayer) · [Timeline](#timeline) · [Lightbox](#lightbox)

---

## Primitivas (`components/ui/`)

### Button
`components/ui/Button.tsx` *(servidor)*. Botón pill con «glow dual» en hover/focus.

| Prop | Tipo | Defecto | Descripción |
| --- | --- | --- | --- |
| `variant` | `"primary" \| "secondary" \| "ghost" \| "outline"` | `"primary"` | `primary` = gradiente cyan→coral |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | alto 36 / 44 / 56 px (el `md` cumple el objetivo táctil de 44 px) |
| `asChild` | `boolean` | `false` | Renderiza el hijo (p. ej. un `<Link>`) con los estilos del botón |
| …resto | atributos de `<button>` | | `onClick`, `disabled`, `type`, `aria-*` |

```tsx
<Button variant="primary" size="lg" onClick={send}>{t("send")}</Button>

<Button asChild variant="outline">
  <Link href="/art">{t("viewArt")}</Link>
</Button>
```
`buttonVariants({ variant, size })` también se exporta para dar estilo de botón a otros elementos.

### Card
`components/ui/Card.tsx` *(servidor)*. Superficie translúcida con borde y elevación/glow en hover.

| Prop | Tipo | Defecto | Descripción |
| --- | --- | --- | --- |
| `accent` | `"none" \| "engineer" \| "artist" \| "dual"` | `"none"` | Color del glow al hover |
| `interactive` | `boolean` | `true` | `false` = sin elevación (tarjetas informativas) |
| `className`, …resto | `div` | | |

```tsx
<Card accent="engineer" className="p-6">
  <h3>{t("title")}</h3>
</Card>
```

### Badge
`components/ui/Badge.tsx` *(servidor)*. Etiqueta pequeña (tecnologías, categorías).

| Prop | Tipo | Defecto | Descripción |
| --- | --- | --- | --- |
| `variant` | `"default" \| "engineer" \| "artist" \| "outline"` | `"default"` | color fijo |
| `hoverAccent` | `"engineer" \| "artist"` | — | el color aparece solo al pasar el cursor |
| …resto | `span` | | |

```tsx
<Badge variant="engineer">React</Badge>
<Badge hoverAccent="artist">After Effects</Badge>
```

### SectionWrapper
`components/ui/SectionWrapper.tsx` *(servidor)*. `<section>` semántica: padding vertical responsive, `aria-labelledby` y reveal opcional.

| Prop | Tipo | Defecto | Descripción |
| --- | --- | --- | --- |
| `id` | `string` | — | ancla de navegación (`#tech`) |
| `labelledBy` | `string` | — | `id` del heading que la titula (`aria-labelledby`) |
| `reveal` | `boolean` | `false` | anima la entrada con `RevealOnScroll` |
| `size` | `"default" \| "narrow" \| "wide"` | `"default"` | ancho del `Container` (solo si `bleed={false}`) |
| `bleed` | `boolean` | `true` | `true` = sin `Container` propio (el `<main>` del layout ya lo aporta) |
| `className`, `children` | | | |

```tsx
<SectionWrapper id="about" labelledBy="about-title" reveal>
  <h2 id="about-title">{t("title")}</h2>
  <p>{t("body")}</p>
</SectionWrapper>
```

---

## Layout (`components/layout/`)

### Navbar
`components/layout/Navbar.tsx` *(cliente)*. Barra fija: logo, enlaces (`navItems` de `site.ts`), `LanguageToggle`, descarga de CV y menú móvil (`MobileMenu`, panel a pantalla completa con focus trap). Cambia a fondo translúcido al hacer scroll y marca la página activa con `aria-current`. **Sin props.**

```tsx
// app/[locale]/layout.tsx
<Navbar />
<main id="main-content">{children}</main>
```
Para cambiar enlaces edita `navItems` (`content/data/site.ts`) y `nav.*` (`messages/`).

### Footer
`components/layout/Footer.tsx` *(servidor)* + `FooterBottom` *(cliente, año actual)*. Tagline, navegación, contacto, redes y copyright. **Sin props**; los datos salen de `siteConfig` y `messages/*.json → footer`.

```tsx
<Footer />
```

---

## Secciones (`components/sections/`)

### Hero
`components/sections/Hero.tsx` *(servidor, con islas cliente)*. Primera pantalla de la home: nombre con `SplitText`, `RotatingRoles` (roles que rotan; con reduced-motion se muestra uno estático), bio, botones de acción y fondo de rejilla + manchas. **Sin props**; roles en `content/data/profile.ts → heroRoles`, resto de textos en `messages → hero`.

```tsx
<Hero />
```

### DualIdentity
`components/sections/DualIdentity.tsx` *(cliente)* + `DualCard` + `useDualScroll`. La escena central: tarjetas Ingeniero y Artista que se acercan con scroll (GSAP ScrollTrigger con pin) y se funden en «un solo perfil». En móvil/reduced-motion se muestra apilada y sin pin. **Sin props**; títulos en `messages → dual`, etiquetas en `profile.ts → engineerTags / artistTags`. No uses `content-visibility` sobre su sección (rompe el pin).

```tsx
<DualIdentity />
```

### ProjectCard
`components/sections/ProjectCard.tsx` *(cliente)*. Tarjeta con preview (imagen, video en hover o gradiente), categoría, título, resumen, stack y enlace al detalle. Recibe **todo ya traducido**; normalmente la monta `ProjectCards`/`ProjectsBrowser` a partir de `projects.ts`.

| Prop | Tipo | Descripción |
| --- | --- | --- |
| `slug` | `string` | URL: `/projects/<slug>` |
| `category` | `"dev" \| "art" \| "mixed"` | color del glow y de la etiqueta |
| `categoryLabel`, `title`, `summary`, `viewLabel` | `string` | textos traducidos (`viewLabel` = nombre accesible del enlace) |
| `stack` | `readonly string[]` | badges visibles |
| `moreLabel` | `string?` | «+3 más» si el stack se recortó |
| `image`, `video` | `string?` | portada y preview en hover |
| `priority` | `boolean?` | `true` solo en la primera tarjeta visible (mejora el LCP) |

```tsx
<ProjectCard
  slug="wifi-audit" category="dev" categoryLabel={t("cat.dev")}
  title="Auditoría Wi-Fi" summary="Análisis de WPA/WPA2/WPA3."
  stack={["Kali", "Wireshark"]} viewLabel={t("view")}
  image="/images/projects/wifi-audit-cover.webp"
/>
```

### Timeline
Hay tres variantes, todas con una línea que se dibuja con el scroll (Framer Motion `useScroll`) y puntos que se activan al pasar:

| Componente | Archivo | Datos |
| --- | --- | --- |
| `TimelineList` | `sections/TimelineList.tsx` *(cliente)* | `entries: TimelineEntry[]` → `{ id, company, role, description, tone: "engineer" \| "artist" \| "neutral" }` |
| `ExperienceTimeline` | `sections/ExperienceTimeline.tsx` *(servidor)* | **sin props**: entradas de `experienceEntries` con `showOnHome: true` (texto `summary_*`) + enlace a `/experience`; no renderiza nada si no hay ninguna |
| `JourneyTimeline` | `about/JourneyTimeline.tsx` *(cliente)* | `steps: JourneyStep[]` → `{ id: "engineer" \| "artist" \| "both", title, text }` |

```tsx
<TimelineList
  entries={[
    { id: "a", company: "Empresa", role: "Rol", description: "Qué hice.", tone: "engineer" },
  ]}
/>

<JourneyTimeline steps={[{ id: "both", title: "Hoy", text: "Dos lenguajes." }]} />
```
Con `prefers-reduced-motion` la línea aparece completa y sin animación.

---

## Media (`components/media/`)

### VideoPlayer
`components/media/VideoPlayer.tsx` *(cliente)*. Reproductor accesible con póster: no descarga el video hasta que se activa (`preload="none"`), botón de reproducir con nombre accesible y controles nativos.

| Prop | Tipo | Defecto | Descripción |
| --- | --- | --- | --- |
| `src` | `string` | — | mp4 en `/public/videos/` |
| `poster` | `string?` | — | portada (`/public/images/`) |
| `title` | `string` | — | nombre accesible («Reproducir {title}») |
| `onActivate` | `() => void` | — | callback al primer play |
| `autoPlay` | `boolean` | `false` | empieza al montar (p. ej. dentro de un modal) |
| `posterPriority` | `boolean` | `false` | carga el póster con prioridad (LCP) |
| `className` | `string` | | |

```tsx
<VideoPlayer src="/videos/showreel.mp4" poster="/images/showreel-poster.webp" title={t("showreel")} />
```
Variantes: `VideoModal` (`open`, `onClose`, `src`, `poster?`, `title`; diálogo con focus trap, Esc cierra y devuelve el foco) y `ShowreelPlayer` (el de la home, lee `showreel` de `site.ts`).

### Lightbox
Dos piezas que trabajan juntas (basadas en `yet-another-react-lightbox`):

**`ImageGallery`** *(cliente)* — galería masonry; cada miniatura es un `<button>` que abre el lightbox.

| Prop | Tipo | Defecto | Descripción |
| --- | --- | --- | --- |
| `items` | `GalleryItem[]` | — | `{ id, src, width, height, alt, openLabel, title?, … }` |
| `labels` | `GalleryLightboxLabels` | — | `{ close, next, previous, label }` ya traducidos |
| `showCaptions` | `boolean` | `false` | título/descripción bajo cada miniatura |
| `accent` | `"engineer" \| "artist"` | `"artist"` | color del anillo de foco/hover |

**`GalleryLightbox`** *(cliente, carga diferida)* — el lightbox en sí: navegación con flechas, Esc cierra, focus trap y el foco vuelve a la miniatura. Props: `items`, `index` (`-1` = cerrado), `onClose`, `labels`. Normalmente lo usas a través de `ImageGallery`.

```tsx
<ImageGallery
  items={[{ id: "1", src: "/images/art/tattoo-01.webp", width: 720, height: 960,
            alt: "Tatuaje fineline", openLabel: "Ampliar Tatuaje 01" }]}
  labels={{ close: t("close"), next: t("next"), previous: t("prev"), label: t("gallery") }}
  showCaptions
/>
```

---

## Animaciones (`components/animations/`)

Útiles al construir páginas nuevas:

| Componente | Props principales | Uso |
| --- | --- | --- |
| `RevealOnScroll` *(cliente)* | `delay`, `duration`, `y`, `stagger`, `once`, `amount`, `className`, `itemClassName` | aparición al entrar en pantalla (IntersectionObserver + CSS) |
| `SplitText` *(cliente)* | `text`, `as`, `by: "words" \| "chars"`, `stagger`, `delay`, `once` | títulos que entran palabra a palabra |
| `Marquee` *(servidor)* | `duration`, `reverse`, `pauseOnHover`, `gapClassName` | cinta horizontal infinita (se detiene con reduced-motion) |

```tsx
<RevealOnScroll stagger={0.1}><Card>…</Card><Card>…</Card></RevealOnScroll>
<SplitText as="h1" text={t("title")} />
```

---

## Cómo crear un componente nuevo

1. Archivo en la carpeta que corresponda, **< 200 líneas**; si crece, divídelo.
2. Server Component por defecto; `"use client"` solo si necesita estado, efectos o animación.
3. Sin texto literal: props o `useTranslations()`.
4. Colores y espacios con tokens de Tailwind; variantes con `cva` si hay más de una.
5. JSDoc en el export: propósito, `@param props.x` y un `@example`.
6. Animación: solo `transform`/`opacity`, con alternativa para `prefers-reduced-motion`. Ver [`ACCESSIBILITY.md`](./ACCESSIBILITY.md#cómo-mantener-la-accesibilidad).
