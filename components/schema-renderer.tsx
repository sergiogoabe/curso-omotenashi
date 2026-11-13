import { CertificateSchema, createOrganizationSchema, schemaToJson } from '@/lib/schema'

interface SchemaRendererProps {
  schema: CertificateSchema | ReturnType<typeof createOrganizationSchema>
}

/**
 * Renderiza Schema JSON-LD como <script> tag
 * Deve estar no head ou próximo dele para máxima compatibilidade
 */
export function SchemaRenderer({ schema }: SchemaRendererProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: schemaToJson(schema),
      }}
    />
  )
}
