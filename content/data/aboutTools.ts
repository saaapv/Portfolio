/** Herramientas del grid de `/about`. Etiquetas en `messages/*.json → about.tools.items`. */
export type AboutToolKey =
  | "code" | "web" | "security" | "networks" | "data" | "ecommerce"
  | "video" | "design" | "illustration" | "photo" | "tattoo" | "motion";

/** Línea a la que pertenece (define el color del icono). */
export type AboutToolLine = "engineer" | "artist";

/** Herramienta: clave de copy, línea y los nombres propios que agrupa. */
export interface AboutTool {
  key: AboutToolKey;
  line: AboutToolLine;
  /** Nombres propios (no se traducen). */
  names: readonly string[];
}

/** Herramientas en orden de aparición (6 de ingeniería, 6 de arte). */
export const aboutTools: readonly AboutTool[] = [
  { key: "code", line: "engineer", names: ["TypeScript", "Node.js"] },
  { key: "web", line: "engineer", names: ["React", "Next.js", "Tailwind CSS"] },
  { key: "security", line: "engineer", names: ["Kali Linux"] },
  { key: "networks", line: "engineer", names: ["TCP/IP", "Wi-Fi"] },
  { key: "data", line: "engineer", names: ["SQL", "Excel"] },
  { key: "ecommerce", line: "engineer", names: ["Shopify", "SIIGO", "Zeus"] },
  { key: "video", line: "artist", names: ["Premiere Pro"] },
  { key: "design", line: "artist", names: ["Figma"] },
  { key: "illustration", line: "artist", names: ["Procreate"] },
  { key: "photo", line: "artist", names: ["Lightroom"] },
  { key: "tattoo", line: "artist", names: ["Fineline", "Blackwork"] },
  { key: "motion", line: "artist", names: ["After Effects"] },
];
