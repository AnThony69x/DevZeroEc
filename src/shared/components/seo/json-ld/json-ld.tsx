interface JsonLdProps {
  data: Record<string, unknown>;
}

/** Datos estructurales (schema.org). Se escapa `<` para que ningún valor pueda cerrar la etiqueta <script>. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
