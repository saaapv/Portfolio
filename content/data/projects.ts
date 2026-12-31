import { showcaseVideos, type ProjectVideo } from "@/content/data/videos";

export type { ProjectVideo };

/** Categoría de un proyecto: define filtro, color del glow y tema de la página de detalle. */
export type ProjectCategory = "dev" | "art" | "mixed";

/**
 * Slug de un proyecto = su URL (`/projects/<slug>`). Texto libre en minúsculas,
 * sin espacios ni tildes (usa guiones): `"mi-proyecto"`. Debe ser único.
 */
export type ProjectSlug = string;

/** Etiqueta del filtro de proyectos de `/tech` (el filtro «Creativo» agrupa los proyectos de arte, video y diseño). */
export type StackFilter = "web" | "security" | "ecommerce" | "creative";

/** Medios de un proyecto. Las rutas son relativas a `/public`. */
export interface ProjectMedia {
  /** Portada (tarjetas, hero del detalle y Open Graph). 16:10 recomendado (1280×800). */
  cover: string;
  /** Imágenes de la galería del detalle (1280×800). */
  gallery: readonly string[];
  /** Video opcional: preview mudo en hover y video principal del detalle (mp4). */
  video?: string;
}

/**
 * Un proyecto. Los textos van en pares español/inglés (`title` es el título en
 * español; `title_en` el inglés) y se eligen con `pick()` de `lib/localized.ts`.
 */
export interface Project {
  id: string;
  slug: ProjectSlug;
  /** Título en español. */
  title: string;
  title_en: string;
  category: ProjectCategory;
  /** Resumen corto (tarjetas y SEO). */
  description_es: string;
  description_en: string;
  /**
   * Secciones del detalle: Reto · Solución · Resultado. Todas son opcionales:
   * si omites una (o la dejas vacía) esa tarjeta no se muestra.
   */
  challenge_es?: string;
  challenge_en?: string;
  solution_es?: string;
  solution_en?: string;
  result_es?: string;
  result_en?: string;
  /** Galería de videos del detalle (opcional; ver `content/data/videos.ts`). */
  videos?: readonly ProjectVideo[];
  /** Tecnologías o herramientas (nombres propios; no se traducen). */
  stack: readonly string[];
  /** Etiquetas para el filtro de `/tech` (solo proyectos con parte técnica). */
  stackTags?: readonly StackFilter[];
  media: ProjectMedia;
  /** Enlaces externos del detalle (objeto vacío si no hay). */
  links: { repo?: string; demo?: string };
  /** `true` = aparece en "Proyectos destacados" de la home (en el orden del array). */
  featured: boolean;
  /** `true` = contenido de ejemplo (muestra el aviso). Ponlo en `false` con datos reales. */
  sample: boolean;
}

/** Ruta del placeholder de proyecto `n` (1–3). Reemplaza los archivos de `public/images/projects/`. */
const placeholder = (n: 1 | 2 | 3) => `/images/projects/placeholder-${n}.webp`;

/** Galería de ejemplo reutilizada hasta tener piezas reales. */
const GALLERY = [placeholder(1), placeholder(2), placeholder(3)] as const;

/**
 * CÓMO AGREGAR UN PROYECTO
 * 1. Copia una entrada de `projects` y cambia `id` (único), `slug`, textos
 *    ES/EN, `category` (`dev` | `art` | `mixed`), `stack` y `links`.
 * 2. Sube las imágenes a `public/images/projects/` (.jpg, .jpeg, .png o .webp; cualquier proporción) y
 *    apunta `media.cover` y `media.gallery` a ellas; opcional `media.video`.
 * 3. Pon `featured: true` para mostrarlo en la home (se recomiendan 3) y
 *    `sample: false` para ocultar el aviso de "contenido de ejemplo".
 * No hace falta tocar componentes ni `messages/*.json`: las páginas
 * `/projects`, `/projects/<slug>`, el sitemap y `generateStaticParams` leen
 * esta lista.
 *
 * ⚠️ Los proyectos salen de las etapas del CV, pero sus stacks, imágenes,
 * galerías y textos son PROVISIONALES (`sample: false`).
 */
export const projects: readonly Project[] = [
  {
    id: "project-01",
    slug: "wifi-audit",
    title: "Auditoría de seguridad WiFi",
    title_en: "WiFi security audit",
    category: "dev",
    description_es: "Tesis de grado: auditoría de redes WiFi con Kali Linux sobre los protocolos WPA, WPA2 y WPA3.",
    description_en: "Degree thesis: WiFi network audit with Kali Linux across the WPA, WPA2 and WPA3 protocols.",
    challenge_es: "Muchas redes WiFi siguen protegidas con configuraciones heredadas. Hacía falta medir, de forma ordenada y repetible, qué tan resistente es cada generación del protocolo.",
    challenge_en: "Many WiFi networks still run on legacy configurations. I needed a repeatable, orderly way to measure how resilient each protocol generation really is.",
    solution_es: "Diseñé un laboratorio controlado y una metodología en cuatro fases con Kali Linux, y comparé WPA, WPA2 y WPA3 bajo las mismas condiciones.",
    solution_en: "I built a controlled lab and a four-phase methodology on Kali Linux, and compared WPA, WPA2 and WPA3 under the same conditions.",
    result_es: "Un comparativo claro de debilidades y mitigaciones por protocolo, con recomendaciones aplicables. El caso de estudio completo está en la sección Tech.",
    result_en: "A clear comparison of weaknesses and mitigations per protocol, with actionable recommendations. The full case study is in the Tech section.",
    stack: ["Kali Linux", "WPA/WPA2/WPA3"],
    stackTags: ["security"],
    media: { cover: "/images/projects/wifi-audit-cover.jpg", gallery: GALLERY },
    links: {},
    featured: true,
    sample: false,
  },
  {
    id: "project-02",
    slug: "karma",
    title: "Karma estudio de tatuajes",
    title_en: "Karma tattoo studio",
    category: "mixed",
    description_es: "Tatuaje y diseño en Karma, un estudio de tatuajes, y su sitio web: de la idea al diseño final sobre la piel y un espacio en línea para contactar por WhatsApp.",
    description_en: "Tattooing and design at Karma, a tattoo studio, and its website: from the idea to the final design on skin and an online space to get in touch via WhatsApp.",
    challenge_es: "Convertir las ideas de cada persona en diseños propios que funcionen sobre la piel y envejezcan bien.",
    challenge_en: "Turn each person's ideas into original designs that work on skin and age well.",
    solution_es: "Conversación con la persona, boceto en Procreate, ajuste de tamaño y zona, y ejecución cuidando el detalle.",
    solution_en: "A conversation with the client, Procreate sketching, size and placement adjustment, and careful execution.",
    result_es: "Piezas únicas para cada persona y un sitio de una sola página (portafolio con filtros, artistas, noticias, preguntas frecuentes y mapa) hecho con Next.js. La galería completa está en la sección Arte.",
    result_en: "Unique pieces for each person and a single-page website (filterable portfolio, artists, news, FAQ and map) built with Next.js. The full gallery is in the Art section.",
    stack: ["Procreate", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    stackTags: ["creative", "web"],
    media: { cover: placeholder(2), gallery: GALLERY },
    links: { repo: "https://github.com/saaapv/Karma", demo: "https://saaapv.github.io/Karma/" },
    featured: true,
    sample: false,
  },

  {
    id: "project-03",
    slug: "freelance",
    title: "Proyectos freelance",
    title_en: "Freelance projects",
    category: "mixed",
    description_es: "Video, diseño y desarrollo web a la medida para clientes independientes, incluido el diseño de mockups para páginas web.",
    description_en: "Custom video, design and web development for independent clients, including web page mockup design.",
    challenge_es: "Clientes y marcas pequeñas que necesitan varios servicios a la vez, sin tener un equipo para cada uno: diseño de mockups y sitios web, desarrollo web a la medida, e-commerce, identidad visual y branding, diseño gráfico, edición y producción de video, fotografía y soluciones de software.",
    challenge_en: "Small clients and brands that need several services at once, without a team for each: web mockup and website design, custom web development, e-commerce, visual identity and branding, graphic design, video editing and production, photography and software solutions.",
    solution_es: "Una sola persona cubre el proceso completo: edición de video, identidad visual, mockups de páginas web en Figma y sitio web con Next.js y Tailwind CSS.",
    solution_en: "One person covers the whole process: video editing, visual identity, web page mockups in Figma and a website built with Next.js and Tailwind CSS.",
    result_es: "Entregas óptimas y funcionales para hacer crecer el negocio o marca.",
    result_en: "Optimal, functional deliverables to help the business or brand grow.",
    stack: ["Next.js", "Premiere Pro", "Figma", "Tailwind CSS"],
    stackTags: ["web", "creative"],
    media: {
      cover: "/images/projects/freelance-cover.jpg",
      gallery: [
        "/images/projects/freelance-mockup-inicio.jpg",
        "/images/projects/freelance-mockup-resumen.jpg",
        "/images/projects/freelance-mockup-contacto.jpg",
      ],
    },
    links: {},
    featured: true,
    sample: false,
  },


  {
    id: "project-06",
    slug: "video-projects",
    title: "Proyectos de video",
    title_en: "Video projects",
    category: "art",
    description_es: "Edición y montaje de piezas audiovisuales: spots, contenido para redes y motion graphics.",
    description_en: "Editing and cutting of audiovisual pieces: spots, social content and motion graphics.",
    stack: ["Premiere Pro", "After Effects"],
    stackTags: ["creative"],
    media: { cover: placeholder(3), gallery: [] },
    videos: showcaseVideos,
    links: {},
    featured: true,
    sample: false,
  },  {
    id: "project-10",
    slug: "nexus",
    title: "Nexus",
    title_en: "Nexus",
    category: "dev",
    description_es: "Gestor personal de tareas, hábitos y recordatorios: tablero Kanban, lista por fechas, panel con métricas y tema claro/oscuro, todo en el navegador.",
    description_en: "Personal task, habit and reminder manager: Kanban board, date-grouped list, metrics dashboard and light/dark theme, all in the browser.",
    challenge_es: "Las tareas se pierden entre notas, chats y listas sueltas, y es difícil saber qué sigue y qué está atrasado.",
    challenge_en: "Tasks get lost across notes, chats and loose lists, and it is hard to know what comes next and what is overdue.",
    solution_es: "Una aplicación web en JavaScript sin frameworks que centraliza tareas, hábitos con rachas y recordatorios con notificaciones. Guarda todo en el navegador (sin servidor ni cuentas) y se usa completa con teclado.",
    solution_en: "A framework-free JavaScript web app that centralizes tasks, habits with streaks and reminders with notifications. It stores everything in the browser (no server or accounts) and is fully usable with the keyboard.",
    result_es: "Una app accesible y rápida: Lighthouse 100 en escritorio y 0 incidencias de accesibilidad.",
    result_en: "A fast, accessible app: Lighthouse 100 on desktop and zero accessibility issues.",
    stack: ["JavaScript", "Vite", "GSAP", "Chart.js"],
    stackTags: ["web"],
    media: { cover: placeholder(1), gallery: [] },
    links: { repo: "https://github.com/saaapv/nexus-task", demo: "https://saaapv.github.io/nexus-task/" },
    featured: true,
    sample: false,
  },
  {
    id: "project-11",
    slug: "cletus",
    title: "Cletus",
    title_en: "Cletus",
    category: "dev",
    description_es: "Aplicación web organizadora de finanzas personales: ingresos, gastos y presupuesto en un solo panel.",
    description_en: "Personal finance organizer web app: income, expenses and budget in a single dashboard.",
    challenge_es: "Llevar las finanzas en papel o en hojas sueltas hace difícil saber en qué se va el dinero y cuánto queda disponible.",
    challenge_en: "Keeping finances on paper or in loose spreadsheets makes it hard to know where the money goes and how much is left.",
    solution_es: "Una aplicación web que registra y organiza los movimientos financieros para ver el panorama completo de un vistazo.",
    solution_en: "A web app that records and organizes financial movements to see the full picture at a glance.",
    result_es: "Más claridad y control sobre el dinero, con la información siempre ordenada.",
    result_en: "More clarity and control over money, with information always organized.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    stackTags: ["web"],
    media: { cover: placeholder(1), gallery: [] },
    links: {},
    featured: true,
    sample: false,
  },

  {
    id: "project-07",
    slug: "tattoos",
    title: "Tatuajes",
    title_en: "Tattoo work",
    category: "art",
    description_es: "Diseño y ejecución de tatuajes: fineline, blackwork, lettering y color.",
    description_en: "Tattoo design and execution: fineline, blackwork, lettering and color.",
    challenge_es: "Convertir una idea personal en un diseño que funcione sobre la piel y envejezca bien.",
    challenge_en: "Turn a personal idea into a design that works on skin and ages well.",
    solution_es: "Un proceso de conversación, boceto en Procreate, ajuste de tamaño y zona, y ejecución cuidando el detalle.",
    solution_en: "A process of conversation, Procreate sketching, size and placement adjustment, and careful execution.",
    result_es: "Piezas únicas pensadas para cada persona. La galería completa está en la sección Arte.",
    result_en: "Unique pieces designed for each person. The full gallery is in the Art section.",
    stack: ["Procreate"],
    stackTags: ["creative"],
    media: { cover: placeholder(2), gallery: GALLERY },
    links: {},
    featured: false,
    sample: false,
  },


];

/** Busca un proyecto por slug (o `undefined`). */
export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/**
 * Proyectos relacionados: primero los de la misma categoría, luego el resto,
 * sin incluir el actual.
 */
export function getRelatedProjects(slug: string, count = 3): Project[] {
  const current = getProject(slug);
  const others = projects.filter((project) => project.slug !== slug);
  const same = others.filter((project) => project.category === current?.category);
  const rest = others.filter((project) => project.category !== current?.category);
  return [...same, ...rest].slice(0, count);
}
