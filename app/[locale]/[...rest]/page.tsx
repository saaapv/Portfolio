import { notFound } from "next/navigation";

/**
 * Captura cualquier URL sin ruta (`/es/lo-que-sea`) y dispara `notFound()`,
 * para que se renderice `app/[locale]/not-found.tsx` DENTRO del layout del
 * idioma (navbar, footer, textos traducidos) en vez del 404 genérico de Next.
 */
export default function CatchAllNotFound() {
  notFound();
}
