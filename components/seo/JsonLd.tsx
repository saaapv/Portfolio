/**
 * Inyecta datos estructurados JSON-LD. Escapa `<` para que ningún valor pueda
 * cerrar el `<script>`.
 *
 * @example
 * <JsonLd data={{ "@context": "https://schema.org", "@type": "Person", name: "…" }} />
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
