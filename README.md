# Santiago Pantoja — Portafolio DUAL

Portafolio bilingüe (ES/EN) de **Santiago Pantoja**, ingeniero de sistemas y artista de Medellín (Colombia).
Un solo perfil con **dos lenguajes**: la línea *Ingeniero* (cyan/índigo, Space Grotesk + JetBrains Mono) y la línea *Artista* (coral/rosa, Fraunces itálica), unidas por un gradiente firma.

🌐 **Sitio desplegado:** _pendiente de publicar_ → cuando exista, reemplaza esta línea por la URL (ver [`docs/DEPLOY.md`](docs/DEPLOY.md)).

| Home | Escena DUAL | Arte |
| --- | --- | --- |
| ![Home](docs/screenshots/home-desktop.jpg) | ![DualIdentity](docs/screenshots/home-dual.jpg) | ![Arte](docs/screenshots/art-desktop.jpg) |

| Tech | Proyectos (EN) | Móvil |
| --- | --- | --- |
| ![Tech](docs/screenshots/tech-desktop.jpg) | ![Projects](docs/screenshots/projects-en.jpg) | ![Móvil](docs/screenshots/home-mobile.jpg) |

> Capturas del build real con **contenido de ejemplo** (fotos, arte y showreel son placeholders).

## Resumen ejecutivo

- **Páginas:** Home · Sobre mí · Tech · Arte · Proyectos (+ detalle) · Experiencia · Contacto, en `/es` y `/en`.
- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript estricto · Tailwind 4 · Framer Motion · GSAP/ScrollTrigger · Lenis · next-intl · React Hook Form + Zod · Resend · pnpm.
- **Calidad:** Lighthouse escritorio 99–100 en las 4 categorías; móvil Accesibilidad/Buenas prácticas/SEO 100 (Performance 74–94, ver diagnóstico en [`docs/QA_REPORT.md`](docs/QA_REPORT.md)); axe-core sin violaciones; WCAG AA; 23 tests unitarios y 9 e2e.
- **Contenido editable sin tocar componentes:** textos en `messages/`, datos en `content/data/`, archivos en `public/`.

## Inicio rápido

```bash
pnpm install
cp .env.example .env.local     # opcional en local
pnpm dev                       # http://localhost:3000
```

Requiere Node ≥ 20.9 y pnpm. Otros comandos: `pnpm build`, `pnpm start`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e`, `pnpm check-i18n`.

## Documentación

| Doc | Contenido |
| --- | --- |
| [`docs/README.md`](docs/README.md) | Visión general, stack con versiones, estructura, arquitectura |
| [`docs/CONTENT_EDITING.md`](docs/CONTENT_EDITING.md) | Editar textos, proyectos, arte, CV, showreel, imágenes y traducciones |
| [`docs/COMPONENTS.md`](docs/COMPONENTS.md) | Catálogo de componentes |
| [`docs/DEPLOY.md`](docs/DEPLOY.md) | Vercel, variables de entorno, dominio y Resend |
| [`docs/ACCESSIBILITY.md`](docs/ACCESSIBILITY.md) | Checklist AA y cómo mantenerla |
| [`docs/QA_REPORT.md`](docs/QA_REPORT.md) | Lighthouse, tests y bugs corregidos |

> Este proyecto usa Next.js 16, con cambios de API respecto a versiones anteriores: consulta `node_modules/next/dist/docs/` antes de modificar rutas o caché (ver `AGENTS.md`).
