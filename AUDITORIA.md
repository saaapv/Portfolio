# Auditoría del proyecto — 11 de diciembre de 2026

Alcance: calidad y errores de código, seguridad y accesibilidad, más los cambios pedidos
(imágenes JPEG, video de presentación en autoplay y contenido editable).

## Estado general

| Comprobación | Resultado |
| --- | --- |
| `pnpm lint` | ✅ sin errores |
| `pnpm typecheck` | ✅ sin errores |
| `pnpm test` | ✅ 98 pruebas pasan (antes 97; se agregó la de la foto de perfil) |
| `pnpm check-i18n` | ✅ ES y EN en paridad |
| `pnpm build` | ✅ compila |

El código está bien organizado, tipado y documentado. No se encontraron errores que rompan el sitio.

## Hallazgos y qué se hizo

### Seguridad
1. **Faltaban cabeceras de seguridad** (anti-iframe/clickjacking, `nosniff`, `Referrer-Policy`,
   `Permissions-Policy`, HSTS). → **Corregido** en `next.config.mjs`. También se ocultó `X-Powered-By`.
2. **Rate limit del formulario se podía saltar** falseando la cabecera `X-Forwarded-For`.
   → **Corregido** en `app/api/contact/route.ts`: ahora usa `x-real-ip` (fijada por Vercel).
3. **Datos personales en los logs** (nombre y email en modo sin `RESEND_API_KEY`). → **Corregido**: solo se registra el asunto.
4. Sin problemas: `.env.local` no contiene claves reales y está en `.gitignore`; el correo escapa el HTML;
   JSON-LD escapa `<`; la imagen OG no acepta texto libre; el formulario valida con Zod y tiene honeypot.
5. Pendiente (recomendado): una Content-Security-Policy completa. No se activó para no romper scripts
   inline de Next/Plausible; conviene configurarla con nonces al publicar.
6. El rate limit es en memoria: en Vercel cada instancia cuenta por separado. Para algo más fuerte, usa Vercel WAF o Upstash.

### Calidad / rendimiento
7. **`public/videos/showreel-placeholder.mp4` pesa ~110 MB y no se usa.** GitHub rechaza archivos >100 MB y
   Vercel lo publicaría. → **Acción tuya:** muévelo fuera de `public/` o bórralo.
8. Foto de perfil con ruta fija dentro de un componente. → **Corregido**: ahora se edita en `content/data/site.ts → profilePhoto`.
9. Logos de marcas con tamaño fijo 160×64. → **Corregido**: el tamaño real se lee del archivo.

### Accesibilidad
10. Buena base: skip link, foco visible, focus trap y Escape en modales, tabs con flechas, `aria-live` en el
    formulario, respeta «reducir movimiento», cursor personalizado solo con mouse.
11. Etiqueta ARIA redundante en el ícono del botón play. → **Corregido** (`aria-hidden`).
12. El nuevo autoplay cumple WCAG 2.2.2: arranca sin sonido, tiene pausa, sonido y pantalla completa,
    se pausa fuera de pantalla y no arranca si el visitante pidió «reducir movimiento».

## Cambios pedidos

- **Imágenes JPEG:** ya se aceptaban `.jpg`/`.jpeg` en proyectos y arte (con conversión automática a AVIF/WebP
  y corrección de rotación EXIF). Ahora también la foto de perfil y los logos se configuran sin tocar código,
  y la prueba de integridad revisa la foto de perfil.
- **Video de presentación en autoplay:** `content/data/site.ts → showreel.autoplay: true` (home y `/art`).
  Pon `false` para volver a la portada con botón play.
- **Contenido editable:** textos en `messages/es.json` y `en.json`; listas en `content/data/profile.ts`;
  proyectos en `content/data/projects.ts`; arte en `content/data/artGallery.ts`; foto, showreel, contacto y
  secciones en `content/data/site.ts`. Guía paso a paso en `MANUAL_EDICION.md` (actualizado).

## Archivos modificados
`next.config.mjs`, `app/api/contact/route.ts`, `app/[locale]/art/page.tsx`, `components/media/VideoPlayer.tsx`,
`components/sections/ShowreelPlayer.tsx`, `components/sections/ShowreelSection.tsx`,
`components/about/AboutPhoto.tsx`, `components/art/Brands.tsx`, `content/data/site.ts`,
`content/data/artGallery.ts`, `messages/es.json`, `messages/en.json`,
`tests/unit/content-integrity.test.ts`, `MANUAL_EDICION.md`, y este `AUDITORIA.md` (nuevo).
