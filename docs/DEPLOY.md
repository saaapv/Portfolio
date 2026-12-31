# Deploy en Vercel

Guía para publicar el portafolio en Vercel, configurar variables de entorno, un dominio
propio y el envío de correos con Resend. Tiempo estimado: **15–20 min** (más la
propagación del DNS si usas dominio propio).

## 1. Antes de empezar

- El código debe estar en un repositorio de **GitHub** (o GitLab/Bitbucket).
- Comprueba en local que todo pasa: `pnpm typecheck && pnpm lint && pnpm check-i18n && pnpm test && pnpm build`.
- Cuenta gratuita en [vercel.com](https://vercel.com) (el plan Hobby alcanza) y en [resend.com](https://resend.com).

## 2. Crear el proyecto en Vercel (paso a paso)

1. En Vercel: **Add New… → Project** y autoriza GitHub.
2. Importa el repositorio `portfolio-santiago`.
3. Vercel detecta **Next.js** y pnpm (por `pnpm-lock.yaml`). Deja los valores por defecto:
   - Framework Preset: `Next.js`
   - Build Command: `next build` (o `pnpm build`)
   - Install Command: `pnpm install`
   - Output Directory: (vacío, lo gestiona Next)
   - Node.js: 20.x o 22.x (Settings → General → Node.js Version)
4. Despliega el **primer build sin variables** si quieres (funciona en modo mock) o, mejor, añade ya las variables de la sección 3 antes de pulsar **Deploy**.
5. Al terminar tendrás una URL `https://<proyecto>.vercel.app`. Ábrela y revisa `/es`, `/en`, el cambio de idioma y el formulario.

A partir de aquí cada `git push` a `main` despliega a producción y cada rama/PR genera una **URL de preview**.

## 3. Variables de entorno

Settings → **Environment Variables**. La referencia completa y comentada está en [`.env.example`](../.env.example).

| Variable | Obligatoria | Entorno | Para qué |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **Sí** (producción) | Production | URL pública **sin barra final**, p. ej. `https://santiagopantoja.com`. Alimenta `canonical`, `hreflang`, `sitemap.xml`, `robots.txt`, imágenes Open Graph y JSON-LD. Si falta, las URLs absolutas apuntarán a `localhost` |
| `RESEND_API_KEY` | Sí, para recibir mensajes | Production (y Preview si quieres probar) | Clave de la API de Resend. **Sin ella el formulario funciona en modo mock** (dice «enviado» pero no manda correo) |
| `CONTACT_FROM` | Recomendada | Production | Remitente, p. ej. `Portafolio <contacto@tu-dominio.com>`. Debe pertenecer a un dominio verificado en Resend. Por defecto: `Portafolio <onboarding@resend.dev>` |
| `NEXT_PUBLIC_ANALYTICS_DOMAIN` | No | Production | Dominio para Plausible. Sin él no se carga analítica |
| `NEXT_PUBLIC_ANALYTICS_SRC` | No | Production | Script de analítica propio (por defecto el de plausible.io) |
| `E2E_BASE_URL`, `PW_CHROMIUM` | No | solo local/CI | Para ejecutar los tests e2e (no se configuran en Vercel) |

> Las variables `NEXT_PUBLIC_*` se **incrustan en el build**: si las cambias, haz **Redeploy**.
> `RESEND_API_KEY` es secreta: nunca la subas al repositorio (`.env*` está en `.gitignore`).
> El correo se envía a `siteConfig.email` (`content/data/site.ts`).

## 4. Conectar Resend (formulario de contacto)

1. En [resend.com](https://resend.com) → **API Keys → Create API Key** (permiso *Sending access*). Copia la clave (`re_…`).
2. Pégala en Vercel como `RESEND_API_KEY` (Production) y haz **Redeploy**.
3. **Prueba rápida:** con el remitente por defecto (`onboarding@resend.dev`) Resend solo entrega al correo con el que te registraste en Resend. Sirve para comprobar que todo funciona.
4. **Para producción**, verifica tu dominio: Resend → **Domains → Add Domain** → añade en tu DNS los registros que indica (SPF/TXT, DKIM, y opcionalmente DMARC) → espera a que aparezca **Verified**.
5. Define `CONTACT_FROM=Portafolio <contacto@tu-dominio.com>` en Vercel y **Redeploy**.
6. Envía un mensaje desde `/es/contact` y comprueba la bandeja (y spam). En Resend → **Logs** ves cada envío.

Comportamiento del endpoint `POST /api/contact`:

- Valida con Zod (mismo esquema que el cliente) y devuelve errores por campo.
- **Honeypot** (`website`): si un bot lo rellena responde `{ ok: true }` sin enviar nada.
- **Rate limit:** 5 envíos / 10 min por IP, **en memoria** (cada instancia serverless lleva su contador). Para algo estricto usa Upstash Redis o Vercel WAF.
- Sin `RESEND_API_KEY` → `{ ok: true, mock: true }`.
- El asunto del correo es `[Portafolio] …` (texto en español en el código del endpoint).

## 5. Dominio propio

1. Vercel → proyecto → **Settings → Domains → Add** → escribe `tu-dominio.com`.
2. Vercel indica qué registros crear en tu proveedor de DNS:
   - Dominio raíz (`tu-dominio.com`): registro **A** → `76.76.21.21` (confirma el valor que muestra Vercel).
   - Subdominio `www`: registro **CNAME** → `cname.vercel-dns.com`.
   (Alternativa: cambiar los nameservers a Vercel.)
3. Espera la propagación (minutos a unas horas). Vercel emite el certificado HTTPS automáticamente.
4. Elige el dominio **principal** (y redirige el otro: Vercel lo ofrece al añadir ambos).
5. Actualiza `NEXT_PUBLIC_SITE_URL=https://tu-dominio.com` y **Redeploy** (si no, el sitemap/canonical seguirán apuntando a `*.vercel.app`).
6. Si el dominio es nuevo para Resend (sección 4), verifícalo también ahí.

## 6. Después de publicar (checklist)

- [ ] `https://tu-dominio.com/` redirige a `/es` (o `/en` según el idioma del navegador).
- [ ] `/sitemap.xml` lista las URLs con tu dominio y `hreflang`; `/robots.txt` apunta al sitemap.
- [ ] Compartir una URL en WhatsApp/LinkedIn muestra la imagen Open Graph (prueba: [opengraph.xyz](https://www.opengraph.xyz)).
- [ ] El formulario envía un correo real y llega.
- [ ] Los CV (`/cv/Santiago-Pantoja-CV-ES.pdf` y `-EN.pdf`) descargan.
- [ ] Lighthouse móvil ≥ 90 con las **fuentes reales** (en el sandbox se midió con fuentes simuladas; ver [`QA_REPORT.md`](./QA_REPORT.md)).
- [ ] Tests contra producción: `E2E_BASE_URL=https://tu-dominio.com pnpm test:e2e` (el test del formulario consume el rate limit; no lo repitas más de 5 veces seguidas).
- [ ] Enviar el sitemap a [Google Search Console](https://search.google.com/search-console).

## 7. Problemas frecuentes

| Síntoma | Causa y solución |
| --- | --- |
| Canonical/OG apuntan a `localhost` | Falta `NEXT_PUBLIC_SITE_URL` en Production → añadirla y Redeploy |
| «Mensaje enviado» pero no llega nada | Falta `RESEND_API_KEY` (modo mock) o el dominio de `CONTACT_FROM` no está verificado; revisa Resend → Logs |
| El build falla con error de tipos | Corre `pnpm typecheck` en local; suele ser un dato de `content/data` incompleto |
| `pnpm check-i18n` falla | Falta una clave en `en.json`/`es.json` o hay una traducción idéntica |
| Error 429 en el formulario | Rate limit (5 / 10 min por IP); espera o reinicia al probar |
| Los cambios de una variable no se ven | Las `NEXT_PUBLIC_*` se incrustan en el build: Redeploy |
