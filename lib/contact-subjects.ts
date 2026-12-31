/**
 * Asuntos disponibles (etiquetas en `messages/*.json → contact.form.subject.options`).
 * Vive aparte del esquema Zod para que el formulario no cargue Zod en el JS inicial.
 */
export const CONTACT_SUBJECTS = ["project", "creative", "tattoo", "job", "other"] as const;
