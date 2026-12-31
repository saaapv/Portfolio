import { NextResponse } from "next/server";
import { Resend } from "resend";

import { siteConfig } from "@/content/data/site";
import { contactSchema } from "@/lib/contact-schema";
import { allowRequest } from "@/lib/rate-limit";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * POST /api/contact — recibe el formulario de contacto.
 *
 * 1. Rate limit por IP (5 envíos / 10 min) → 429.
 * 2. Valida con el mismo esquema Zod del cliente → 400.
 * 3. Honeypot (`website` con contenido) → responde 200 sin enviar nada.
 * 4. Sin `RESEND_API_KEY`: modo mock (registra en consola y responde 200 con `mock: true`).
 * 5. Con clave: envía el correo con Resend a `siteConfig.email` → 502 si falla.
 *
 * Variables: `RESEND_API_KEY`, `CONTACT_FROM` (remitente verificado en Resend).
 */
export async function POST(request: Request) {
  // `x-real-ip` lo fija la plataforma (Vercel); `x-forwarded-for` puede traer valores del cliente.
  const ip =
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() ||
    "unknown";
  if (!allowRequest(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const raw = body as { website?: unknown } | null;
  if (typeof raw?.website === "string" && raw.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }
  const { email, subject, message } = parsed.data;
  // Sin saltos de línea: el nombre va en el asunto del correo (evita inyección de cabeceras).
  const name = parsed.data.name.replace(/[\r\n]+/g, " ");

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Sin datos personales en los logs: solo el asunto.
    console.info("[contact:mock] RESEND_API_KEY no definida; mensaje no enviado:", { subject });
    return NextResponse.json({ ok: true, mock: true });
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM ?? "Portafolio <onboarding@resend.dev>",
      to: siteConfig.email,
      replyTo: email,
      subject: `[Portafolio] ${subject} — ${name}`,
      html: `<p><strong>${escapeHtml(name)}</strong> (${escapeHtml(email)})</p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
      text: `${name} <${email}>\n\n${message}`,
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] fallo al enviar:", error);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
}
