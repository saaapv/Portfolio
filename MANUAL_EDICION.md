# Manual de edición: cómo personalizar tu portafolio

Para Santiago, sin necesidad de saber programar. Se asume que ya tienes el proyecto abierto en VS Code y `pnpm dev` corriendo (si no, mira [`MANUAL_PRINCIPIANTE.md`](./MANUAL_PRINCIPIANTE.md)). Cada vez que guardas un archivo (`Ctrl + S`) el navegador se actualiza solo.

---

## 0. Las 6 reglas de oro

1. **Siempre guarda** con `Ctrl + S` y mira el navegador.
2. **Edita solo lo que está entre comillas** (el texto). No cambies los nombres a la izquierda de los `:` ni borres comas, llaves `{ }` o corchetes `[ ]`.
3. **Todo texto va en dos idiomas**: español (`es`) e inglés (`en`). Si cambias uno, cambia el otro.
4. **Copia y pega** una entrada existente para crear una nueva, y luego cambia sus valores.
5. **Si algo se rompe**, `Ctrl + Z` deshace. VS Code subraya en rojo el error y la terminal dice el archivo y la línea.
6. **Antes de terminar**, en una segunda terminal ejecuta `pnpm check-i18n`, `pnpm typecheck` y `pnpm test` (este último comprueba que no repetiste ids y que todas las imágenes existen). Si no muestran errores, todo está bien.

---

## 1. Mapa: «veo esto en el sitio» → «lo edito aquí»

| Lo que quiero cambiar | Archivo |
| --- | --- |
| Roles que rotan en el inicio | `content/data/profile.ts` → `heroRoles` |
| Mi nombre, bio y textos de botones del inicio | `messages/es.json` y `en.json` → `"hero"` |
| Etiquetas de las tarjetas «Ingeniero» y «Artista» | `content/data/profile.ts` → `engineerTags`, `artistTags` |
| Historia y filosofía de «Sobre mí» (párrafos) | `content/data/profile.ts` → `aboutStory`, `aboutPhilosophy` |
| Trayectoria de «Sobre mí» | `content/data/profile.ts` → `journeySteps` |
| Proceso creativo de `/art` | `content/data/profile.ts` → `processSteps` |
| Formación y certificaciones de `/tech` | `content/data/profile.ts` → `education` |
| Metodología y conclusiones del caso WiFi | `content/data/profile.ts` → `methodSteps`, `caseConclusions` |
| Mostrar u ocultar secciones completas | `content/data/site.ts` → `sections` |
| Títulos y subtítulos de cada página | `messages` → bloque de la página (`"tech"`, `"art"`, `"experience"`, `"projects"`, `"contact"`) |
| Menú de navegación (nombres) | `messages` → `"nav"` |
| Pie de página (tagline, ciudad) | `messages` → `"footer"` |
| Título y descripción para Google | `messages` → `"metadata"` y `"seo"` |
| Mensajes del formulario | `messages` → `"form"` |
| Proyectos | `content/data/projects.ts` |
| Piezas de arte (tatuajes, videos, diseño, fotos) | `content/data/artGallery.ts` |
| Experiencia (página `/experience`) | `content/data/experience.ts` |
| Experiencias que salen en el inicio | `content/data/experience.ts` (`showOnHome: true` + `summary_es/en`) |
| Habilidades (cinta del inicio y `/tech`) | `content/data/skills.ts` |
| Herramientas de «Sobre mí» | `content/data/aboutTools.ts` + `messages` → `"about"` → `"tools"` |
| Email, teléfono, LinkedIn, GitHub | `content/data/site.ts` |
| Showreel (video del inicio): video, portada y reproducción automática | `content/data/site.ts` → `showreel` + `public/videos/` |
| Foto de perfil (inicio y «Sobre mí») | `content/data/site.ts` → `profilePhoto` + `public/images/profile/` (`showOnHome: false` la quita del inicio) |
| CV | `public/cv/` |
| Fotos e imágenes | `public/images/` |
| Colores | `app/globals.css` |

**Truco para encontrar cualquier texto:** pulsa `Ctrl + Shift + F` (buscar en todo el proyecto), escribe una frase que veas en el sitio y VS Code te dice en qué archivo está.

---

## 2. Editar textos (`messages/`)

Abre `messages/es.json`. Verás algo así:

```json
"hero": {
  "name": "Santiago Pantoja",
  "bio": "Me muevo entre el código y la imagen..."
}
```

**Cambiar un texto:** edita lo que está a la derecha de los `:` entre comillas, guarda, y haz lo mismo en el mismo lugar de `messages/en.json`.

**Ejemplos útiles**
- **Cambiar un rol que rota en el inicio:** ya no está en `messages`; edítalo en `content/data/profile.ts` → `heroRoles` (ver §2.1).
- **Cambiar tu historia:** `content/data/profile.ts` → `aboutStory` y `aboutPhilosophy` (ver §2.1).
- **Cambiar la ciudad del pie de página:** `footer.location`.

**Normas**
- Si el texto lleva comillas dobles dentro, escríbelas así: `\"`. Ejemplo: `"Lo llaman \"el rey\""`.
- Si ves `{algo}` entre llaves (por ejemplo `{name}`), déjalo igual en ambos idiomas: se reemplaza solo.
- La **descripción para Google** (`metadata.description` y `seo.*`) debe medir **entre 150 y 160 caracteres**.
- `pnpm check-i18n` te avisa si dejaste una clave sin traducir o una frase idéntica en ambos idiomas (traducción olvidada).

### 2.1 Listas que se editan en `content/data/profile.ts`
Todo lo que es una **lista** (roles, etiquetas, párrafos, pasos, formación…) vive en `content/data/profile.ts`, no en `messages`. Cada elemento lleva el texto en los dos idiomas:

```ts
{ es: "Fotografía", en: "Photography" },
```

- **Agregar:** copia una línea o bloque `{ … },` dentro de la lista y cambia los textos.
- **Quitar:** borra el bloque completo. Si la lista queda vacía, esa sección se oculta sola.
- **Orden:** el de la lista es el orden en pantalla.
- Los pasos (`journeySteps`, `processSteps`, `methodSteps`, `education`) llevan además un `id` propio (texto libre, único, sin espacios) y `title` / `text`.
- No hay que tocar `messages` ni registrar nada más: guarda y revisa `/es` y `/en`.

| Lista | Dónde se ve |
| --- | --- |
| `heroRoles` | Roles que rotan en el inicio |
| `engineerTags` / `artistTags` | Tarjetas de la escena central del inicio |
| `aboutStory` / `aboutPhilosophy` | Pestañas de `/about` (un elemento = un párrafo) |
| `journeySteps` | Línea de tiempo de `/about` (`tone`: `engineer`, `artist` o `both`) |
| `processSteps` | «Proceso creativo» de `/art` (recomendado 3–5) |
| `education` | Formación de `/tech` (`icon`: `graduation` o `award`) |
| `methodSteps` / `caseConclusions` | Caso de estudio WiFi de `/tech` |

### 2.2 Ocultar secciones completas (`sections` en `site.ts`)
En `content/data/site.ts` hay un bloque `sections` con un interruptor por sección. Pon `false` para ocultar:

```ts
export const sections = {
  home: { dual: true, skills: true, featured: true, showreel: true, experience: true },
  about: { journey: true, tools: true },
  tech: { skills: true, projects: true, caseStudy: true, education: true },
  art: { showreel: true, videos: true, tattoos: true, design: true, process: true, brands: true },
};
```

Una galería sin piezas, o una lista vacía, también se oculta sola.

### Quitar los avisos de «contenido de ejemplo»
Cuando reemplaces el contenido por el real, borra o cambia los avisos:

| Aviso | Dónde |
| --- | --- |
| «Piezas de ejemplo…» (`/art`) | Ver «Cómo quitar un aviso» abajo (archivo `app/[locale]/art/page.tsx`, clave `art.sampleNote`) |
| «Los logros de cada etapa son de ejemplo…» (`/experience`) | Ver abajo (archivo `app/[locale]/experience/page.tsx`, clave `experience.sampleNote`) |
| «Video de ejemplo…» (showreel) | Se oculta solo con `isPlaceholder: false` en `site.ts` (ver §5) |
| «Contenido de ejemplo…» en cada proyecto | Se oculta con `sample: false` en ese proyecto (ver §6) |
| Nota de la tesis WiFi (`/tech`) | `tech.case.sampleNote` cuando tengas los datos reales |
| Nota bajo la foto (`/about`) | `about.photoNote` |

**Forma rápida:** deja el texto del aviso **vacío (`""`) en `es.json` y en `en.json`** y el aviso desaparece (hay que vaciarlo en los dos idiomas; `pnpm check-i18n` lo acepta). Así no tienes que tocar código.

**Cómo quitar un aviso borrando el código** (ejemplo con `/art`):
1. `Ctrl + Shift + F` y busca `sampleNote`. Verás en qué archivos aparece.
2. En `app/[locale]/art/page.tsx` borra **toda la línea** `<p className="mt-4 ...">{t("sampleNote")}</p>`.
3. En `messages/es.json` y `en.json` borra la línea `"sampleNote": "...",` del bloque `"art"`. Cuidado con las comas: si era la última línea del bloque, quita también la coma de la línea anterior.
4. Repite para `/experience` (archivo `app/[locale]/experience/page.tsx`, bloque `"experience"`).
5. Guarda y ejecuta `pnpm typecheck && pnpm check-i18n`.

---

## 3. Cambiar imágenes y fotos (`public/images/`)

Todo lo que pongas en `public/` se sirve en el sitio con la ruta que empieza en `/`. Ejemplo: `public/images/profile/foto.webp` → `/images/profile/foto.webp`.

**Formas de reemplazar una imagen**
- **La más fácil:** copia tu archivo a la misma carpeta **con el mismo nombre** del que quieres reemplazar. No hay que tocar código.
- **Con otro nombre:** copia el archivo y cambia la ruta en el archivo de datos que la usa.

| Imagen | Carpeta / archivo | Medidas |
| --- | --- | --- |
| Foto de perfil (inicio y `/about`) | `public/images/profile/` (ruta en `content/data/site.ts` → `profilePhoto`) | cuadrada, mínimo 800 px |
| Portadas y galería de proyectos | `public/images/projects/` | 1280×800 (16:10) |
| Piezas de arte | `public/images/art/` | cualquiera: el ancho y alto se leen solos |
| Logos de marcas (cinta de `/art`) | `public/images/brands/` | SVG o PNG con fondo transparente (el tamaño se lee solo) |
| Portada del showreel | `public/images/showreel-poster.jpg` | 1280×720 |

**Formatos:** `.jpg`, `.jpeg`, `.png`, `.webp` y `.avif`. **Puedes usar fotos JPEG directamente** (de celular o cámara): el sitio las redimensiona y las convierte a AVIF/WebP automáticamente para cada pantalla, corrige la rotación EXIF y lee su ancho y alto solo. En el lightbox (vista ampliada) también se sirven versiones optimizadas.

**Consejos**
- Una foto de celular de 3–6 MB funciona, pero conviene **menos de 2 MB** para que el repositorio no engorde.
- Nombres **sin espacios ni tildes** y **con la misma mayúscula/minúscula** que en el código: `mi-tatuaje-01.jpg`. Windows no distingue mayúsculas pero Vercel sí; `pnpm test` te avisa si un archivo no coincide exactamente.
- Cómo copiar archivos en VS Code: arrástralos desde el Explorador de Windows a la carpeta correspondiente en el panel izquierdo de VS Code.
- **Texto alternativo (`alt`):** sale de los títulos y descripciones que escribas en los datos; que sean descriptivos («Tatuaje fineline de una rosa en el antebrazo»).

---

## 4. Cambiar el CV

1. Exporta tu CV a PDF en español y en inglés.
2. Cópialos a `public/cv/` con **estos nombres exactos**, reemplazando los que hay:
   - `Santiago-Pantoja-CV-ES.pdf`
   - `Santiago-Pantoja-CV-EN.pdf`
3. Los botones «Descargar CV» entregan el PDF del idioma que esté activo.

---

## 5. Cambiar el showreel y los videos

**Showreel (video del inicio)**
1. Exporta tu video: **MP4, H.264, 1080p o 720p, menos de 30 MB**. Un video de ~100 MB o más no conviene en `public/` (puede superar los límites de Vercel y hace lento el sitio). Ya se incluye una versión comprimida en `public/videos/showreel.mp4`.
2. Cópialo a `public/videos/` con el nombre `showreel.mp4`. Guarda el original pesado **fuera** de la carpeta `public/`.
3. Cambia la portada: copia una imagen (JPEG sirve) a `public/images/`, por ejemplo `showreel-poster.jpg`, 1280×720.
4. Abre `content/data/site.ts` y edita este bloque:

```ts
export const showreel = {
  src: "/videos/showreel.mp4",
  poster: "/images/showreel-poster.jpg",
  autoplay: true,
  isPlaceholder: false,
} as const;
```

- `autoplay: true` → el video **se reproduce solo** al llegar a la sección, sin sonido y en bucle (los navegadores no permiten autoplay con sonido). El visitante puede activar el sonido, pausar o verlo en pantalla completa. Si su sistema tiene activado «reducir movimiento», se muestra la portada con el botón play (accesibilidad).
- `autoplay: false` → portada con botón play que abre el video en grande.
- `isPlaceholder: false` oculta el aviso «video de ejemplo».

> ⚠️ `public/videos/showreel-placeholder.mp4` pesa ~110 MB y ya no se usa: muévelo fuera de `public/` (o bórralo). GitHub rechaza archivos de más de 100 MB y Vercel lo publicaría igual.

**Videos de proyectos y de `/art`**
- Copia el mp4 a `public/videos/` y pon su ruta en `media.video` del proyecto o de la pieza (ver §6 y §7).
- Opcional: un clip **corto y sin sonido** (3–5 s, menos de 1 MB) en `media.preview` para que se reproduzca al pasar el cursor.

> Videos pesados (más de 30–50 MB): súbelos a YouTube/Vimeo y enlázalos con `links.demo` del proyecto, para que el sitio cargue rápido.

---

## 6. Proyectos (`content/data/projects.ts`)

### Editar un proyecto existente
Busca su `title` con `Ctrl + F`, y cambia los campos. Cada texto va en pareja español / inglés (`description_es` / `description_en`, `challenge_es` / `challenge_en`, etc.).

Campos importantes:
- `featured: true` → aparece en «Proyectos destacados» del inicio.
- `sample: false` → quita el aviso «contenido de ejemplo».
- `media.cover` y `media.gallery` → imágenes (rutas en `public/images/projects/`).
- `links: { repo: "https://…", demo: "https://…" }` → botones del detalle (o `{}` si no hay).

### Agregar un proyecto nuevo
1. Copia las imágenes (`.jpg`, `.jpeg`, `.png`, `.webp`; la medida da igual, se leen solas) a `public/images/projects/`.
2. Ya **no hay que registrar el slug** en ningún tipo: el `slug` es texto libre (minúsculas y guiones) y se vuelve la URL.
3. Copia una entrada completa del array `projects` (desde `{` hasta `},`), pégala al final y cambia los valores:

```ts
{
  id: "mi-proyecto",
  slug: "mi-proyecto",
  title: "Mi proyecto",
  title_en: "My project",
  category: "dev",                 // "dev", "art" o "mixed"
  description_es: "Una frase corta.",
  description_en: "One short sentence.",
  challenge_es: "El reto…",   challenge_en: "The challenge…",
  solution_es: "La solución…", solution_en: "The solution…",
  result_es: "El resultado…",  result_en: "The result…",
  stack: ["Next.js", "TypeScript"],
  media: {
    cover: "/images/projects/mi-proyecto-cover.jpg",
    gallery: ["/images/projects/mi-proyecto-1.jpg", "/images/projects/mi-proyecto-2.png"],
  },
  links: {},
  featured: false,
  sample: false,
},
```

4. Guarda y abre `http://localhost:3000/es/projects/mi-proyecto`. Con `featured: true` también sale en el inicio.

`slug` e `id` deben ser **únicos**; `pnpm test` avisa si repites uno o si apuntas a una imagen que no existe.

**Para borrar un proyecto:** elimina su entrada completa.

---

## 7. Piezas de arte (`content/data/artGallery.ts`)

Cada pieza tiene un `type` que decide en qué galería de `/art` aparece: `"tattoo"`, `"video"`, `"design"` o `"photo"`.

**Agregar una pieza**
1. Copia la imagen (`.jpg`, `.jpeg`, `.png`, `.webp`) a `public/images/art/`. No hace falta anotar ancho ni alto: se leen del archivo.
2. Copia una pieza del mismo tipo y cambia sus valores:

```ts
{
  id: "tattoo-09",                       // único, no repetir
  type: "tattoo",
  title: "Rosa fineline",
  title_en: "Fineline rose",
  description_es: "Fineline en antebrazo, 12 cm.",
  description_en: "Fineline on the forearm, 12 cm.",
  media: { src: "/images/art/tattoo-09.jpg" },   // width/height son opcionales
  year: 2026,                            // o null
  tags: ["fineline", "forearm"],
  sizeCm: 12,
},
```

**Para un video:** `type: "video"`, `media.src` = miniatura (imagen), `media.video` = mp4 completo y, opcional, `media.preview` = clip corto sin sonido.

**Etiquetas (`tags`)**: texto libre. Si la etiqueta existe en `art.tags` de `messages` (`fineline, blackwork, lettering, color, forearm, calf, shoulder, ribs, hand, back, edit, motion, social, spot`) se muestra traducida; si no, se muestra tal cual la escribas (por ejemplo `"acuarela"`). Para traducir una nueva, agrégala a `art.tags` en ambos `messages`.

El **orden** en el archivo es el orden en pantalla. Para quitar una pieza, borra su entrada completa.

---

## 8. Agregar y editar experiencia (`content/data/experience.ts`)

Hay **un solo lugar**: `experienceEntries`. Cada etapa sale en `/experience` y, si le pones `showOnHome: true`, también en el timeline resumido del inicio.

### 8.1 Editar una etapa de `/experience`
Busca la empresa en `experienceEntries` y completa:

```ts
start: "2022-03",       // año o año-mes. null = no se muestra
end: "present",         // "2024-06", "present" (= Presente) o null
location: "Medellín, Colombia",   // o null
mode: "remote",         // "onsite" (presencial), "remote" o "hybrid"; o null
bullets_es: ["Logro 1.", "Logro 2.", "Logro 3."],
bullets_en: ["Achievement 1.", "Achievement 2.", "Achievement 3."],
skills: [{ es: "Atención bilingüe", en: "Bilingual support" }],
```

Los `null` significan «aún sin dato»: la página simplemente no muestra ese campo. Reemplázalos por los datos reales.

### 8.2 Agregar una experiencia nueva
1. Ya no hay que registrar el identificador en ningún tipo (el `id` es texto libre y único).
2. Copia una entrada completa de `experienceEntries` (de `{` a `},`), pégala **en la posición donde quieres que aparezca** (el orden del archivo es el orden en pantalla) y cambia los valores:

```ts
{
  id: "mi-empresa",
  company: "Mi Empresa",
  role_es: "Desarrollador web",
  role_en: "Web developer",
  tone: "engineer",       // "engineer" (cyan), "artist" (coral) o "neutral"
  kind: "work",           // "work" (empleo/proyecto) o "education" (estudio)
  start: "2025",
  end: "present",
  location: "Medellín, Colombia",
  mode: "hybrid",
  bullets_es: ["Qué hice 1.", "Qué hice 2.", "Qué hice 3."],
  bullets_en: ["What I did 1.", "What I did 2.", "What I did 3."],
  skills: [{ es: "React", en: "React" }, { es: "Next.js", en: "Next.js" }],
  showOnHome: true,        // opcional: también en el inicio
  summary_es: "Resumen corto para el inicio.",
  summary_en: "Short summary for the home page.",
},
```

3. Guarda y mira `http://localhost:3000/es/experience`.

**Borrar una etapa:** elimina su entrada completa.

### 8.3 Experiencias en el inicio (línea de tiempo resumida)
Las que tengan `showOnHome: true` salen en el inicio, en el orden del archivo, con el texto `summary_es` / `summary_en` (si falta, se usa el primer logro). Para quitar una del inicio, pon `showOnHome: false` o bórrala del bloque. Si ninguna tiene `showOnHome`, la sección se oculta sola.

Recomendación: máximo 4–5 en el inicio para que se vea limpio. Ya no existen `homeMilestones` ni `timeline.items` en `messages`.

---

## 9. Habilidades y herramientas

### Habilidades (`content/data/skills.ts`)
Agrega una línea al array `skills`:

```ts
{ name: "Python", category: "backend", marquee: true },
```

- `category`: `frontend`, `backend`, `security`, `it`, `data`, `ecommerce`, `crm`, `art`, `video`, `design`.
- `marquee: true` → aparece también en la cinta que se mueve en el inicio.
- Los nombres de tecnologías no se traducen.
- Para borrar una, elimina su línea.

### Herramientas de «Sobre mí» (`content/data/aboutTools.ts`)
Cada tarjeta agrupa nombres propios: edita la lista `names`, por ejemplo `names: ["TypeScript", "Node.js", "Python"]`. El título de la tarjeta está en `messages` → `about.tools.items`.

---

## 10. Datos de contacto y enlaces (`content/data/site.ts`)

```ts
export const siteConfig = {
  email: "tu@correo.com",          // también es donde llegan los mensajes del formulario
  phone: "+57 ...",
  social: {
    linkedin: "https://www.linkedin.com/in/...",
    github: "https://github.com/tu-usuario",   // ⚠️ confirma que es el tuyo
    previousPortfolio: "https://...",
  },
} as const;
```

---

## 11. Colores y fuentes (`app/globals.css`)

Abre `app/globals.css` y busca estas variables (en la parte de arriba):

| Variable | Qué controla |
| --- | --- |
| `--accent-engineer` | color de la línea Ingeniero (cyan) |
| `--accent-artist` | color de la línea Artista (coral) |
| `--grad-dual` | gradiente firma (botones, logo) |
| `--bg-base` | fondo general |

Cambia el código de color (por ejemplo `#38bdf8`) y guarda. **Cuidado con el contraste:** el texto debe leerse bien sobre el fondo oscuro (usa colores claros; verifica en contrast-ratio.com, mínimo 4.5:1).

---

## 12. Menú de navegación

- Nombres del menú: `messages` → `"nav"`.
- Orden o enlaces: `navItems` en `content/data/site.ts`.
- Para quitar un enlace, bórralo de `navItems`.

---

## 13. Cómo comprobar y publicar tus cambios

1. Revisa en el navegador **las dos versiones** (`/es` y `/en`) y en tamaño móvil (en Chrome: `F12` → icono de teléfono).
2. En una segunda terminal:

```powershell
pnpm check-i18n
pnpm typecheck
pnpm test
```

3. Guarda en git (panel **Control de código fuente**, `Ctrl + Shift + G`): escribe un mensaje (por ejemplo `content: agrego experiencia en Mi Empresa`) → **Confirmar** → **Sincronizar cambios**.
4. Si el sitio está en Vercel, se publica solo en 1–2 minutos.

---

## 14. Errores comunes al editar

| Problema | Causa y solución |
| --- | --- |
| Pantalla roja o error al guardar | Falta una coma, comilla o llave; VS Code subraya el lugar. Deshaz con `Ctrl + Z` |
| `check-i18n` dice «falta clave» | Editaste solo un idioma: replica el cambio en el otro |
| `check-i18n` dice «idéntico» | Dejaste una frase sin traducir en inglés |
| La imagen no se ve | El nombre o la ruta no coinciden (mayúsculas, espacios, extensión; `.JPEG` ≠ `.jpeg` en Vercel). La ruta empieza con `/images/...`. `pnpm test` te dice cuál falta |
| El proyecto/pieza no aparece | El `id` o `slug` está repetido, o falta una coma entre entradas |
| Error de TypeScript («Type ... is not assignable») | Valor no permitido (por ejemplo una `category` o `tag` inexistente); el mensaje dice cuál |
| El cambio no se ve | Falta guardar, o estás viendo el otro idioma, o `pnpm dev` no está corriendo |

---

## 15. Lista rápida de lo pendiente por reemplazar

- [ ] CV en español e inglés → `public/cv/`
- [ ] Showreel real (ya hay uno comprimido) → `public/videos/showreel.mp4`; mueve el original pesado fuera de `public/`
- [ ] Foto de perfil → `public/images/profile/`
- [ ] Portadas y galerías de proyectos + `sample: false`
- [ ] Piezas de arte reales → `public/images/art/` y `artGallery.ts`
- [ ] Fechas, ciudad y modalidad de cada experiencia
- [ ] Confirmar usuario de GitHub y certificación VIPRI
- [ ] Revisar los textos de ejemplo (logros, retos, soluciones, resultados)
- [ ] Quitar los avisos de «contenido de ejemplo» (§2)

Referencia técnica más detallada: [`CONTENT_EDITING.md`](./CONTENT_EDITING.md).
