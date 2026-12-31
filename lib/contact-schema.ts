import { z } from "zod";

import { CONTACT_SUBJECTS } from "@/lib/contact-subjects";

export { CONTACT_SUBJECTS };

/**
 * Esquema Zod del formulario de contacto, compartido por el cliente (RHF) y el
 * endpoint. Los mensajes de error son claves de `contact.form.validation`.
 * `website` es el honeypot: debe llegar vacío.
 */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "nameMin").max(80, "nameMax"),
  email: z.email({ error: "emailInvalid" }).max(160, "emailInvalid"),
  subject: z.enum(CONTACT_SUBJECTS, { error: "subjectInvalid" }),
  message: z.string().trim().min(10, "messageMin").max(2000, "messageMax"),
  website: z.string().max(0).optional(),
});

/** Datos válidos del formulario. */
export type ContactInput = z.infer<typeof contactSchema>;
