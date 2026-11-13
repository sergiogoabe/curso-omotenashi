/**
 * JSON-LD Schema.org helpers para SEO
 */

export interface OrganizationSchema {
  "@context": "https://schema.org"
  "@type": "Organization"
  name: string
  url: string
  logo: string
  description: string
  sameAs: string[]
}

export interface CertificateSchema {
  "@context": "https://schema.org"
  "@type": "Certificate"
  name: string
  issuer: {
    "@type": "Organization"
    name: string
    url: string
  }
  recipient: {
    "@type": "Person"
    name: string
    affiliation: {
      "@type": "Organization"
      name: string
    }
  }
  dateIssued: string
  dateExpires: string
  credentialCategory: string
  validationUrl: string
}

export const createOrganizationSchema = (
  name: string,
  domain: string,
  description: string
): OrganizationSchema => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name,
  url: `https://${domain}`,
  logo: `https://${domain}/logo.png`,
  description,
  sameAs: [
    `https://www.linkedin.com/company/omotenashi`,
    `https://www.instagram.com/omotenashi_br`,
  ],
})

export const createCertificateSchema = (
  companyName: string,
  companyDomain: string,
  tier: string,
  issuedAt: Date,
  expiresAt: Date,
  codigo: string
): CertificateSchema => ({
  "@context": "https://schema.org",
  "@type": "Certificate",
  name: `Certificação Omotenashi ${tier}`,
  issuer: {
    "@type": "Organization",
    name: "Instituto Omotenashi",
    url: "https://omotenashi.com.br",
  },
  recipient: {
    "@type": "Person",
    name: companyName,
    affiliation: {
      "@type": "Organization",
      name: companyName,
    },
  },
  dateIssued: issuedAt.toISOString().split('T')[0],
  dateExpires: expiresAt.toISOString().split('T')[0],
  credentialCategory: "Service Training",
  validationUrl: `https://omotenashi.com.br/selo/verificar/${codigo}`,
})

export const schemaToJson = (schema: any): string => {
  return JSON.stringify(schema, null, 2)
}
