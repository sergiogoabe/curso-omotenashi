import { serializeJsonLd, type JsonLd } from "@/lib/schema"

/** Renderiza JSON-LD como <script>; o conteúdo é escapado contra injeção de HTML. */
export function SchemaRenderer({ schema }: { schema: JsonLd }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
}
