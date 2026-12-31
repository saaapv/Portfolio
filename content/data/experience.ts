/** Color del hito: engineer (cyan), artist (coral) o neutral. */
export type MilestoneTone = "engineer" | "artist" | "neutral";

/**
 * Identificador de una etapa (texto libre, único): `"mi-empresa"`. Ya no hay que
 * registrarlo en ningún tipo: basta con agregar la entrada a `experienceEntries`.
 */
export type ExperienceKey = string;

/** Modalidad de trabajo. */
export type WorkMode = "onsite" | "remote" | "hybrid";

/** Texto corto en ambos idiomas (habilidades demostradas). */
export interface LocalizedLabel {
  es: string;
  en: string;
}

/**
 * Una etapa de la trayectoria (`/experience`). Los textos van en pares
 * `_es` / `_en`; se eligen con `pick()` de `lib/localized.ts`.
 *
 * `start`, `end`, `location` y `mode` son `null` mientras Santiago no
 * entregue el dato: la página simplemente no los muestra. `end` admite
 * `"present"` (se traduce a "Presente" / "Present").
 */
export interface Experience {
  id: ExperienceKey;
  /** Empresa o institución (nombre propio, no se traduce). */
  company: string;
  role_es: string;
  role_en: string;
  /** Color del hito en el timeline. */
  tone: MilestoneTone;
  /** `work` = empleo o proyecto; `education` = formación. */
  kind: "work" | "education";
  /** Año o fecha de inicio (`"2022"`, `"2022-03"`), o `null` si falta. */
  start: string | null;
  /** Fecha de fin, `"present"` o `null`. */
  end: string | null;
  /** Ciudad / país, o `null` si falta. */
  location: string | null;
  mode: WorkMode | null;
  /** Logros (3 por etapa; hoy de ejemplo, redactados desde el resumen del CV). */
  bullets_es: readonly string[];
  bullets_en: readonly string[];
  /** Habilidades demostradas (badges). */
  skills: readonly LocalizedLabel[];
  /**
   * `true` = la etapa aparece también en el timeline resumido de la home (se
   * recomiendan 3–5). Usa `summary_es` / `summary_en` como texto corto.
   */
  showOnHome?: boolean;
  /** Resumen para la home (un párrafo). Si falta, se usa el primer logro. */
  summary_es?: string;
  summary_en?: string;
}

/**
 * Trayectoria completa, en el orden en que se muestra.
 *
 * CÓMO EDITARLA: reemplaza `start`/`end`/`location`/`mode` (hoy `null`) por
 * los datos reales y ajusta `bullets_*`. Para añadir una etapa, agrega su id a
 * `ExperienceKey` y una entrada nueva. ⚠️ Los bullets actuales son de ejemplo.
 */
export const experienceEntries: readonly Experience[] = [
  {
    id: "iqor",
    company: "iQor",
    role_es: "Customer Service Representative bilingüe",
    role_en: "Bilingual Customer Service Representative",
    tone: "neutral",
    kind: "work",
    start: null,
    end: null,
    location: null,
    mode: null,
    bullets_es: ["Atención de clientes en español e inglés.", "Resolución de casos con calidad y tiempos de respuesta.", "Comunicación clara en situaciones de presión."],
    bullets_en: ["Customer support in Spanish and English.", "Case resolution with quality and response-time targets.", "Clear communication under pressure."],
    skills: [{ es: "Atención bilingüe", en: "Bilingual support" }, { es: "Inglés B2", en: "English B2" }, { es: "Resolución de casos", en: "Case resolution" }],
    showOnHome: true,
    summary_es: "Atención al cliente bilingüe mediante llamadas entrantes, gestionando pedidos, transacciones de pago, consultas de envío y resolución de inconvenientes. Ofrecí experiencias de servicio eficientes, aplicando estrategias de venta cruzada, manteniendo registros precisos y cumpliendo estándares de calidad.",
    summary_en: "Customer support through inbound calls, managing order processing, payment transactions, shipping inquiries, and issue resolution. Delivered effective customer experiences while applying cross-selling strategies, maintaining accurate records, and ensuring compliance with quality standards.",
  },
  {
    id: "concentrix",
    company: "Concentrix",
    role_es: "Agente bilingüe",
    role_en: "Bilingual agent",
    tone: "neutral",
    kind: "work",
    start: null,
    end: null,
    location: null,
    mode: null,
    bullets_es: ["Soporte y servicio al cliente en español e inglés.", "Seguimiento de incidencias hasta su cierre.", "Trabajo en equipo con metas de calidad."],
    bullets_en: ["Customer support and service in Spanish and English.", "Following incidents through to closure.", "Teamwork with quality goals."],
    skills: [{ es: "Atención bilingüe", en: "Bilingual support" }, { es: "Comunicación", en: "Communication" }, { es: "Soporte", en: "Support" }],
    showOnHome: true,
    summary_es: "Atención al cliente bilingüe en inglés y español a través de llamadas, chat y correo electrónico. Gestioné un alto volumen de interacciones, resolví consultas, realicé seguimiento a casos pendientes y mantuve documentación precisa en herramientas CRM, garantizando una comunicación clara y estándares de calidad.",
    summary_en: "Bilingual customer support in English and Spanish across voice, chat, and email channels. Managed high volumes of customer interactions, resolved inquiries, followed up on pending cases, and maintained accurate CRM documentation while ensuring service quality, clear communication, and customer satisfaction.",
  },
  {
    id: "freelance",
    company: "Freelance",
    role_es: "Video, diseño y desarrollo",
    role_en: "Video, design and development",
    tone: "artist",
    kind: "work",
    start: null,
    end: null,
    location: null,
    mode: null,
    bullets_es: ["Edición de video y piezas gráficas para clientes independientes.", "Sitios web a la medida con Next.js y Tailwind CSS.", "Gestión directa de clientes, de la idea a la entrega."],
    bullets_en: ["Video editing and graphic pieces for independent clients.", "Custom websites with Next.js and Tailwind CSS.", "Direct client management, from idea to delivery."],
    skills: [{ es: "Edición de video", en: "Video editing" }, { es: "Diseño gráfico", en: "Graphic design" }, { es: "Desarrollo web", en: "Web development" }],
    showOnHome: true,
    summary_es: "Trabajé de manera independiente en proyectos digitales y creativos, combinando desarrollo web, soluciones de software, diseño gráfico, fotografía y producción audiovisual. Gestioné proyectos desde la conceptualización hasta la entrega, colaboré directamente con clientes, desarrollé y mantuve sitios web y creé contenido digital para fortalecer marcas y su presencia en línea.",
    summary_en: "Worked independently on digital and creative projects, combining web development, software solutions, graphic design, photography, and video production. Managed projects from concept to delivery, collaborated directly with clients, developed and maintained websites, and created digital content to strengthen brands and their online presence.",
  },
  {
    id: "cromatic",
    company: "Marketing Cromatic",
    role_es: "Dirección creativa",
    role_en: "Creative direction",
    tone: "artist",
    kind: "work",
    start: null,
    end: null,
    location: null,
    mode: null,
    bullets_es: ["Conceptos y sistemas visuales para marcas de clientes.", "Dirección de producción de piezas gráficas y audiovisuales.", "Coordinación con el equipo de marketing."],
    bullets_en: ["Concepts and visual systems for client brands.", "Production direction of graphic and audiovisual pieces.", "Coordination with the marketing team."],
    skills: [{ es: "Dirección creativa", en: "Creative direction" }, { es: "Branding", en: "Branding" }, { es: "Producción visual", en: "Visual production" }],
  },
  {
    id: "zaos",
    company: "Grupo ZAOS",
    role_es: "E-commerce Shopify",
    role_en: "Shopify e-commerce",
    tone: "engineer",
    kind: "work",
    start: null,
    end: null,
    location: null,
    mode: null,
    bullets_es: ["Operación y mejora de tienda en Shopify.", "Integración con SIIGO y Zeus.", "Orden de catálogo, pedidos y facturación."],
    bullets_en: ["Operation and improvement of a Shopify store.", "Integration with SIIGO and Zeus.", "Keeping order across catalog, orders and invoicing."],
    skills: [{ es: "Shopify", en: "Shopify" }, { es: "E-commerce", en: "E-commerce" }, { es: "SIIGO", en: "SIIGO" }, { es: "Zeus", en: "Zeus" }],
    showOnHome: true,
    summary_es: "Gestión de ventas online, atención al cliente y procesos de facturación para marcas comerciales. Administré plataformas de comercio electrónico en Shopify, acompañé a los clientes durante sus procesos de compra, atendí consultas sobre productos y brindé soporte técnico y mantenimiento básico de equipos informáticos.",
    summary_en: "Managed online sales operations, customer support, and billing processes for retail brands. Administered Shopify e-commerce platforms, assisted customers throughout the purchasing process, handled product inquiries, and provided basic computer maintenance and technical support to ensure smooth business operations.",
  },
  {
    id: "mariana",
    company: "Universidad Mariana",
    role_es: "Ingeniería de Sistemas",
    role_en: "Systems Engineering",
    tone: "engineer",
    kind: "education",
    start: "2022",
    end: null,
    location: null,
    mode: null,
    bullets_es: ["Formación en desarrollo de software, redes y ciberseguridad.", "Tesis: auditoría de seguridad WiFi con Kali Linux.", "Certificación de inglés nivel B2."],
    bullets_en: ["Training in software development, networks and cybersecurity.", "Thesis: WiFi security audit with Kali Linux.", "English B2 certification."],
    skills: [{ es: "Ingeniería de Sistemas", en: "Systems Engineering" }, { es: "Ciberseguridad", en: "Cybersecurity" }, { es: "Redes", en: "Networks" }, { es: "Kali Linux", en: "Kali Linux" }],
  },
];
