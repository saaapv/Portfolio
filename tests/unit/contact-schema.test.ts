import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";

const valid = {
  name: "Ana Pérez",
  email: "ana@example.com",
  subject: "project",
  message: "Hola, quiero hablar de un proyecto.",
  website: "",
};

describe("contactSchema", () => {
  it("acepta datos válidos", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("devuelve claves de i18n como mensajes de error", () => {
    const result = contactSchema.safeParse({ ...valid, name: "A", email: "x", message: "corto" });
    expect(result.success).toBe(false);
    const messages = result.error?.issues.map((i) => i.message);
    expect(messages).toEqual(expect.arrayContaining(["nameMin", "emailInvalid", "messageMin"]));
  });

  it("rechaza el honeypot relleno", () => {
    expect(contactSchema.safeParse({ ...valid, website: "spam" }).success).toBe(false);
  });

  it("rechaza un asunto fuera de la lista", () => {
    expect(contactSchema.safeParse({ ...valid, subject: "otro" }).success).toBe(false);
  });
});
