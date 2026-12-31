/**
 * Categorías de habilidades. Las etiquetas visibles viven en
 * `messages/*.json → skills.categories`.
 */
export type SkillCategory =
  | "frontend"
  | "backend"
  | "security"
  | "it"
  | "data"
  | "ecommerce"
  | "crm"
  | "art"
  | "video"
  | "design";

/** Línea a la que pertenece una categoría (define el color del punto en el marquee). */
export type SkillKind = "engineer" | "artist" | "shared";

/** Herramienta o tecnología. Los nombres propios no se traducen. */
export interface Skill {
  name: string;
  category: SkillCategory;
  /** Nombre de un icono de lucide-react (reservado; hoy no se muestra). */
  icon?: string;
  /** Dominio de 1 a 5 (reservado; hoy no se muestra para no inventar niveles). */
  level?: 1 | 2 | 3 | 4 | 5;
  /** `true` = aparece en la cinta (marquee) de la home. */
  marquee?: boolean;
}

/** Categorías en el orden en que se muestran en `/tech` (las 7 técnicas primero). */
export const skillCategories: readonly SkillCategory[] = [
  "frontend",
  "backend",
  "security",
  "it",
  "data",
  "ecommerce",
  "crm",
  "art",
  "video",
  "design",
];

/** Categorías que muestra `/tech` (la línea de ingeniería). */
export const techCategories: readonly SkillCategory[] = skillCategories.slice(0, 7);

/** Línea (color) de cada categoría. */
export const categoryKind: Record<SkillCategory, SkillKind> = {
  frontend: "engineer",
  backend: "engineer",
  security: "engineer",
  it: "engineer",
  data: "engineer",
  crm: "engineer",
  ecommerce: "shared",
  art: "artist",
  video: "artist",
  design: "artist",
};

/**
 * Todas las habilidades. Para añadir una: agrega `{ name, category }` (y
 * `marquee: true` si debe salir en la cinta de la home). El orden dentro de
 * cada categoría es el de aparición.
 *
 * ⚠️ Lista armada a partir del perfil y las etapas del CV: confirma o ajusta.
 * No se asignan `level` porque no hay datos reales de dominio.
 */
export const skills: readonly Skill[] = [
  { name: "React", category: "frontend", marquee: true },
  { name: "Next.js", category: "frontend", marquee: true },
  { name: "TypeScript", category: "frontend", marquee: true },
  { name: "Tailwind CSS", category: "frontend", marquee: true },
  { name: "JavaScript", category: "frontend" },
  { name: "HTML", category: "frontend" },
  { name: "CSS", category: "frontend" },
  { name: "Framer Motion", category: "frontend" },
  { name: "Node.js", category: "backend", marquee: true },
  { name: "REST APIs", category: "backend" },
  { name: "Git", category: "backend" },
  { name: "Kali Linux", category: "security", marquee: true },
  { name: "Wireshark", category: "security" },
  { name: "Aircrack-ng", category: "security" },
  { name: "WPA/WPA2/WPA3", category: "security" },
  { name: "TCP/IP", category: "it" },
  { name: "Linux", category: "it" },
  { name: "Wi-Fi", category: "it" },
  { name: "VLAN", category: "it" },
  { name: "SQL", category: "data" },
  { name: "Excel", category: "data" },
  { name: "Google Sheets", category: "data" },
  { name: "Shopify", category: "ecommerce", marquee: true },
  { name: "WordPress", category: "ecommerce", marquee: true },
  { name: "Zeus", category: "crm", marquee: true },
  { name: "SIIGO", category: "crm", marquee: true },
  { name: "Procreate", category: "art", marquee: true },
  { name: "Fineline", category: "art" },
  { name: "Blackwork", category: "art" },
  { name: "Lettering", category: "art" },
  { name: "Premiere Pro", category: "video", marquee: true },
  { name: "After Effects", category: "video" },
  { name: "Figma", category: "design", marquee: true },
  { name: "Lightroom", category: "design" },
];

/** Habilidades de una categoría, en orden. */
export function getSkillsByCategory(category: SkillCategory): Skill[] {
  return skills.filter((skill) => skill.category === category);
}

/**
 * Línea (`engineer` / `artist`) de una tecnología por su nombre, para colorear
 * su badge al hover. `undefined` si no está en la lista o es compartida
 * (e-commerce).
 */
export function getSkillAccent(name: string): "engineer" | "artist" | undefined {
  const skill = skills.find((s) => s.name === name);
  const kind = skill ? categoryKind[skill.category] : undefined;
  return kind === "engineer" || kind === "artist" ? kind : undefined;
}
