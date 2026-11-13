/**
 * JSON-LD (schema.org) para SEO.
 * Todas as URLs derivam de NEXT_PUBLIC_APP_URL para não divergir do domínio publicado.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "https://curso-omotenashi.vercel.app").replace(/\/+$/, "")

const ORGANIZATION_NAME = "Curso Omotenashi"

export type JsonLd = Record<string, unknown>

export const createOrganizationSchema = (): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: ORGANIZATION_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  description: "A arte japonesa da hospitalidade aplicada ao atendimento brasileiro.",
})

export const createCertificateSchema = (input: {
  companyName: string
  tierLabel: string
  verifyCode: string
  issuedAt: Date | null
  expiresAt: Date | null
}): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "EducationalOccupationalCredential",
  name: `${input.tierLabel} — Certificação Omotenashi`,
  credentialCategory: "certificate",
  identifier: input.verifyCode,
  url: `${SITE_URL}/selo/verificar/${encodeURIComponent(input.verifyCode)}`,
  recognizedBy: { "@id": `${SITE_URL}/#organization`, "@type": "Organization", name: ORGANIZATION_NAME, url: SITE_URL },
  about: { "@type": "Organization", name: input.companyName },
  ...(input.issuedAt ? { dateCreated: input.issuedAt.toISOString().slice(0, 10) } : {}),
  ...(input.expiresAt ? { expires: input.expiresAt.toISOString().slice(0, 10) } : {}),
})

/**
 * Serializa para inserção em <script type="application/ld+json">.
 * Escapa `<`, `>` e `&` para que dados vindos do banco (ex.: nome da empresa)
 * não consigam fechar a tag e injetar HTML.
 */
export const serializeJsonLd = (schema: JsonLd): string =>
  JSON.stringify(schema)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029")
