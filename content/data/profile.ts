import type { Localized } from "@/lib/localized";

/**
 * Listas de contenido de las páginas. AQUÍ se agrega, edita o quita información:
 * cada lista es un arreglo; para agregar un elemento copia uno y cambia sus textos
 * (`es` = español, `en` = inglés); para quitarlo, borra su bloque `{ … },`.
 * Los títulos de sección y los textos únicos siguen en `messages/es.json` y `en.json`.
 */

/** Roles que rotan en el Hero (la home). El primero también es el `jobTitle` del SEO. */
export const heroRoles: readonly Localized[] = [
  { es: "Ingeniero de Sistemas", en: "Systems Engineer" },
  { es: "Customer Service Representative", en: "Customer Success" },
  { es: "Editor de Video", en: "Video Editor" },
  { es: "Tatuador", en: "Tattoo Artist" },
  
];

/** Etiquetas de la tarjeta «Ingeniero» (escena DUAL de la home). */
export const engineerTags: readonly Localized[] = [
  { es: "Desarrollo web", en: "Web development" },
  { es: "Ciberseguridad", en: "Cybersecurity" },
  { es: "Redes", en: "Networking" },
  { es: "Soporte IT", en: "IT support" },
];

/** Etiquetas de la tarjeta «Artista» (escena DUAL de la home). */
export const artistTags: readonly Localized[] = [
  { es: "Edición de video", en: "Video editing" },
  { es: "Diseño gráfico", en: "Graphic design" },
  { es: "Fotografía", en: "Photography" },
  { es: "Tatuaje", en: "Tattooing" },
  { es: "Motion design", en: "Motion design" },
];

/** Pestaña «Historia» de `/about`: un elemento = un párrafo. */
export const aboutStory: readonly Localized[] = [
  { es: "Empecé atendiendo clientes en español e inglés en centros de contacto, donde aprendí a escuchar y a resolver bajo presión.", en: "I started by helping customers in Spanish and English in contact centers, where I learned to listen and solve problems under pressure." },
  { es: "En paralelo estudié Ingeniería de Sistemas y desarrollé mi lado creativo: video, diseño gráfico y tatuaje.", en: "In parallel I studied Systems Engineering and grew my creative side: video, graphic design and tattooing." },
  { es: "Hoy combino ambos: construyo software y tambien ayudo a las personas a solucionar problemas", en: "Today I combine both: I build software and also help people solve problems." },
];

/** Pestaña «Filosofía» de `/about`: un elemento = un párrafo. */
export const aboutPhilosophy: readonly Localized[] = [
  { es: "Un buen sistema y una buena imagen comparten lo mismo: claridad. Si algo no se entiende en segundos, hay que rediseñarlo.", en: "A good system and a good image share one thing: clarity. If something isn't understood in seconds, it needs a redesign." },
  { es: "Prefiero entender el problema antes de elegir la herramienta, y cuidar los detalles que casi nadie nota pero todos sienten.", en: "I'd rather understand the problem before choosing the tool, and care for the details almost nobody notices but everybody feels." },
];

/** Paso de la trayectoria de `/about`. `tone` define el color del punto: `engineer`, `artist` o `both`. */
export interface JourneyStepData {
  id: string;
  tone: "engineer" | "artist" | "both";
  title: Localized;
  text: Localized;
}

/** Timeline «De ingeniero a ingeniero y artista» de `/about`. */
export const journeySteps: readonly JourneyStepData[] = [
  {
    id: "engineer",
    tone: "engineer",
    title: { es: "Engineer", en: "Engineer" },
    text: { es: "Atención técnica, sistemas y redes. La base: método y precisión.", en: "Technical support, systems and networks. The base: method and precision." },
  },
  {
    id: "artist",
    tone: "artist",
    title: { es: "Artist", en: "Artist" },
    text: { es: "Video, diseño y tatuaje. La mirada: criterio visual y narrativa.", en: "Video, design and tattoo. The eye: visual judgment and storytelling." },
  },
  {
    id: "both",
    tone: "both",
    title: { es: "Ingeniero + Artista", en: "Engineer + Artist" },
    text: { es: "Producto digital con identidad: código limpio y diseño con intención.", en: "Digital product with identity: clean code and design with intent." },
  },
];

/** Paso del proceso creativo de `/art`. */
export interface ProcessStepData {
  id: string;
  title: Localized;
  text: Localized;
}

/** «Proceso creativo» de `/art` (se recomiendan 3–5 pasos). */
export const processSteps: readonly ProcessStepData[] = [
  {
    id: "concept",
    title: { es: "Concepto", en: "Concept" },
    text: { es: "Entender la idea, el público y la emoción que debe transmitir.", en: "Understand the idea, the audience and the emotion it should convey." },
  },
  {
    id: "sketch",
    title: { es: "Boceto", en: "Sketch" },
    text: { es: "Explorar rápido con referencias, tableros y bocetos a mano.", en: "Explore fast with references, boards and hand sketches." },
  },
  {
    id: "production",
    title: { es: "Producción", en: "Production" },
    text: { es: "Dar forma a la pieza: ilustrar, grabar, tatuar o diseñar.", en: "Shape the piece: illustrate, shoot, tattoo or design." },
  },
  {
    id: "post",
    title: { es: "Post", en: "Post" },
    text: { es: "Edición, color, sonido y ajuste fino hasta que se sienta bien.", en: "Editing, color, sound and fine-tuning until it feels right." },
  },
];

/** Formación o certificación de `/tech`. `icon`: `"graduation"` (estudio) o `"award"` (certificación). */
export interface EducationItem {
  id: string;
  icon: "graduation" | "award";
  title: Localized;
  place: Localized;
  text: Localized;
}

/** «Formación y certificaciones» de `/tech`. */
export const education: readonly EducationItem[] = [
  {
    id: "mariana",
    icon: "graduation",
    title: { es: "Ingeniería de Sistemas", en: "Systems Engineering" },
    place: { es: "Universidad Mariana", en: "Universidad Mariana" },
    text: { es: "Formación en desarrollo, redes y ciberseguridad.", en: "Training in development, networks and cybersecurity." },
  },
  {
    id: "vipri",
    icon: "award",
    title: { es: "VIPRI · Inglés B2", en: "VIPRI · English B2" },
    place: { es: "Certificación", en: "Certification" },
    text: { es: "Nivel B2 del Marco Común Europeo de Referencia.", en: "B2 level of the Common European Framework of Reference." },
  },
];

/** Paso de la metodología del caso de estudio de `/tech`. */
export interface MethodStepData {
  id: string;
  title: Localized;
  text: Localized;
}

/** Pasos de la metodología del caso de estudio WiFi (se recomiendan 3–4). */
export const methodSteps: readonly MethodStepData[] = [
  {
    id: "recon",
    title: { es: "Reconocimiento", en: "Reconnaissance" },
    text: { es: "Identificar redes, canales y protocolo de cifrado.", en: "Identify networks, channels and encryption protocol." },
  },
  {
    id: "capture",
    title: { es: "Captura", en: "Capture" },
    text: { es: "Obtener el tráfico de autenticación necesario.", en: "Obtain the authentication traffic needed." },
  },
  {
    id: "attack",
    title: { es: "Ataque", en: "Attack" },
    text: { es: "Probar ataques de diccionario fuera de línea y otros vectores conocidos.", en: "Try offline dictionary attacks and other known vectors." },
  },
  {
    id: "analysis",
    title: { es: "Análisis", en: "Analysis" },
    text: { es: "Comparar resultados y documentar mitigaciones.", en: "Compare results and document mitigations." },
  },
];

/** Conclusiones del caso de estudio WiFi: un elemento = un punto de la lista. */
export const caseConclusions: readonly Localized[] = [
  { es: "La fortaleza de WPA2 depende casi por completo de la calidad de la contraseña.", en: "WPA2's strength depends almost entirely on password quality." },
  { es: "WPA3 mejora el modelo de autenticación, pero su despliegue y los modos de compatibilidad importan tanto como el protocolo.", en: "WPA3 improves the authentication model, but deployment and compatibility modes matter as much as the protocol." },
  { es: "La recomendación práctica: migrar a WPA3 cuando sea posible y mantener claves largas y únicas.", en: "The practical advice: migrate to WPA3 when possible and keep keys long and unique." },
];
