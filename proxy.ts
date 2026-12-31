import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";

import { projects } from "@/content/data/projects";
import { routing } from "@/lib/i18n";

const intl = createMiddleware(routing);
const knownSlugs = new Set<string>(projects.map((p) => p.slug));
const PROJECT_PATH = new RegExp(`^/(?:${routing.locales.join("|")})/projects/([^/]+)/?$`);

/**
 * Proxy de i18n: detecta/redirige el locale (`/` → `/es`) y mantiene la cookie.
 *
 * Además responde 404 real a `/{locale}/projects/<slug>` con un slug que no
 * existe: con `cacheComponents` el `notFound()` de la página ocurre cuando el
 * shell ya se envió (HTTP 200), y `dynamicParams` no está disponible.
 *
 * En Next.js 16 la convención `middleware.ts` está deprecada y se llama
 * `proxy.ts`; el comportamiento es idéntico.
 */
export default function proxy(request: NextRequest) {
  const slug = PROJECT_PATH.exec(request.nextUrl.pathname)?.[1];
  if (slug && !knownSlugs.has(slug)) {
    // Reescribe a una ruta inexistente: Next responde con su página 404 (HTTP 404).
    const url = request.nextUrl.clone();
    url.pathname = `${url.pathname.split("/").slice(0, 2).join("/")}/__not-found`;
    return NextResponse.rewrite(url);
  }
  return intl(request);
}

export const config = {
  // Excluye API, imágenes OG, internals de Next y archivos estáticos (cualquier ruta con punto).
  matcher: "/((?!api|og|trpc|_next|_vercel|.*\\..*).*)",
};
