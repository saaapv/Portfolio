"use client";

import { CheckCircle2, TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { CONTACT_SUBJECTS } from "@/lib/contact-subjects";
import type { ContactInput } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "success" | "error" | "rateLimited";

const FIELD =
  "mt-2 w-full rounded-xl border border-border bg-surface px-4 py-3 text-fg-primary placeholder:text-fg-secondary/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-engineer aria-[invalid=true]:border-accent-artist";

/**
 * Formulario de contacto (React Hook Form + Zod). Valida en el cliente con el
 * mismo esquema que el endpoint, incluye honeypot (`website`) y anuncia el
 * resultado en una región `aria-live` (éxito: `status`; error: `alert`).
 *
 * @example
 * <ContactForm /> // valida con Zod y envía a POST /api/contact
 */
export function ContactForm() {
  const t = useTranslations("form");
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    // Zod (~40 kB) y el resolver se descargan en la primera validación, no en la carga de la página.
    resolver: async (values, context, options) => {
      const [{ zodResolver }, { contactSchema }] = await Promise.all([
        import("@hookform/resolvers/zod"),
        import("@/lib/contact-schema"),
      ]);
      return zodResolver(contactSchema)(values, context, options);
    },
    defaultValues: { name: "", email: "", subject: undefined, message: "", website: "" },
  });

  const onSubmit = async (data: ContactInput) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.status === 429) return setStatus("rateLimited");
      if (!res.ok) return setStatus("error");
      reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const err = (name: keyof ContactInput) => {
    const key = errors[name]?.message;
    return key ? t(`validation.${key}` as "validation.nameMin") : undefined;
  };
  const describe = (name: keyof ContactInput) => (errors[name] ? `${name}-error` : undefined);
  const sending = status === "sending";

  const fieldError = (name: keyof ContactInput) =>
    err(name) ? (
      <p id={`${name}-error`} className="mt-1.5 text-sm text-accent-artist">{err(name)}</p>
    ) : null;

  return (
    <div>
      <div aria-live="polite" role="status" className={cn(status === "success" ? "block" : "hidden")}>
        {status === "success" && (
          <div className="rounded-2xl border border-accent-engineer/40 bg-accent-engineer/10 p-6">
            <CheckCircle2 aria-hidden="true" className="size-8 text-accent-engineer" />
            <h3 className="mt-3 font-display text-2xl font-semibold">{t("success.title")}</h3>
            <p className="mt-1 text-fg-secondary">{t("success.body")}</p>
            <Button variant="outline" className="mt-5" onClick={() => setStatus("idle")}>
              {t("success.again")}
            </Button>
          </div>
        )}
      </div>

      <div role="alert" className={cn(status === "error" || status === "rateLimited" ? "mb-6 block" : "hidden")}>
        {(status === "error" || status === "rateLimited") && (
          <div className="flex gap-3 rounded-2xl border border-accent-artist/40 bg-accent-artist/10 p-4">
            <TriangleAlert aria-hidden="true" className="size-6 shrink-0 text-accent-artist" />
            <div>
              <p className="font-semibold">{t("error.title")}</p>
              <p className="text-fg-secondary">
                {status === "rateLimited" ? t("rateLimited") : t("error.body")}
              </p>
            </div>
          </div>
        )}
      </div>

      {status !== "success" && (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <div>
            <label htmlFor="name" className="font-medium">
              {t("name.label")} <span className="text-fg-secondary">({t("required")})</span>
            </label>
            <input id="name" autoComplete="name" placeholder={t("name.placeholder")} aria-invalid={!!errors.name} aria-describedby={describe("name")} className={FIELD} {...register("name")} />
            {fieldError("name")}
          </div>
          <div>
            <label htmlFor="email" className="font-medium">
              {t("email.label")} <span className="text-fg-secondary">({t("required")})</span>
            </label>
            <input id="email" type="email" autoComplete="email" placeholder={t("email.placeholder")} aria-invalid={!!errors.email} aria-describedby={describe("email")} className={FIELD} {...register("email")} />
            {fieldError("email")}
          </div>
          <div>
            <label htmlFor="subject" className="font-medium">
              {t("subject.label")} <span className="text-fg-secondary">({t("required")})</span>
            </label>
            <select id="subject" defaultValue="" aria-invalid={!!errors.subject} aria-describedby={describe("subject")} className={FIELD} {...register("subject")}>
              <option value="" disabled>{t("subject.placeholder")}</option>
              {CONTACT_SUBJECTS.map((s) => (
                <option key={s} value={s} className="bg-bg-elevated">{t(`subject.options.${s}`)}</option>
              ))}
            </select>
            {fieldError("subject")}
          </div>
          <div>
            <label htmlFor="message" className="font-medium">
              {t("message.label")} <span className="text-fg-secondary">({t("required")})</span>
            </label>
            <textarea id="message" rows={6} placeholder={t("message.placeholder")} aria-invalid={!!errors.message} aria-describedby={describe("message")} className={FIELD} {...register("message")} />
            {fieldError("message")}
          </div>

          {/* Honeypot: invisible para personas y lectores de pantalla; los bots lo rellenan. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              {t("honeypot")}
              <input tabIndex={-1} autoComplete="off" {...register("website")} />
            </label>
          </div>

          <Button type="submit" size="lg" disabled={sending} aria-busy={sending}>
            {sending ? t("sending") : t("submit")}
          </Button>
        </form>
      )}
    </div>
  );
}
