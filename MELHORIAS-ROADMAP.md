# 🎯 Roadmap de Melhorias — Omotenashi

Prioridade: Alto → Médio → Baixo  
Esforço: Rápido (< 30min) → Médio (30min-2h) → Grande (> 2h)

---

## 🔴 P0 — Rápidas & Alto Impacto (Semana 1)

### 1. Sentry Error Tracking
**Esforço:** Rápido (15min)  
**Impacto:** Visibility em production errors  
**Status:** 📋 Pendente

```bash
npm install @sentry/nextjs
# Integrar em next.config.js e _app.tsx
# Capturar erros não tratados + webhooks Asaas
```

### 2. Google Analytics
**Esforço:** Rápido (10min)  
**Impacto:** Conversão tracking (seal + course)  
**Status:** 📋 Pendente

```bash
npm install next-gtag
# Configurar GA4 measurement ID
# Track: view_item, add_to_cart, purchase eventos
```

### 3. Schema.json para Certificações
**Esforço:** Rápido (20min)  
**Impacto:** SEO + AI citation (schema.org/Certificate)  
**Status:** 📋 Pendente

- Add Organization schema
- Add Certificate schema (em `/selo/verificar/<código>`)
- Add LocalBusiness schema para Omotenashi

---

## 🟡 P1 — Performance & SEO (Semana 2)

### 4. ISR para /selo/verificar/* 
**Esforço:** Médio (45min)  
**Impacto:** Cache estático de verificações (>90% cache hit)  
**Status:** 📋 Pendente

```typescript
// app/selo/verificar/[codigo]/page.tsx
export const revalidate = 3600 // 1h ISR
```

### 5. Admin Audit Log
**Esforço:** Médio (1h)  
**Impacto:** Compliance + debugging  
**Status:** 📋 Pendente

- Model: AuditLog (admin, action, before, after, timestamp)
- Hook: Capturar mudanças em `/admin/selo`
- UI: Listar em `/admin/audit`

### 6. Email Delivery Monitoring
**Esforço:** Médio (30min)  
**Impacto:** Detectar falhas de Resend  
**Status:** 📋 Pendente

- Webhook: Resend delivery events
- Alert: Falhas detectadas em `api/webhooks/resend`

---

## 🟢 P2 — Enhancement (Semana 3)

### 7. PDF Generation Caching
**Esforço:** Médio (1h)  
**Impacto:** -80% latência em re-downloads  
**Status:** 📋 Pendente

- Cache PDF em Redis (key: `cert:codigo:pdf`, TTL 1h)
- Bust on certification change

### 8. Open Graph para Certificados
**Esforço:** Rápido (15min)  
**Impacto:** Compartilhamento em redes (preview melhor)  
**Status:** 📋 Pendente

```tsx
<meta property="og:title" content={`Certificação ${company} - ${tier}`} />
<meta property="og:image" content={`/api/og/certificado/${codigo}`} />
```

### 9. Sitemap Dinâmico
**Esforço:** Médio (30min)  
**Impacto:** SEO (Google indexação de certificações públicas)  
**Status:** 📋 Pendente

- Add `public/sitemap.xml` (dinâmico com certificações)
- Add robots.txt com sitemap reference

### 10. Dashboard Analytics
**Esforço:** Grande (2-3h)  
**Impacto:** Business intelligence  
**Status:** 📋 Pendente

- Metrics: Total certificates, revenue by tier, conversion rate
- Chart: Trends (últimos 30 dias)
- Alerts: Webhook failures, high error rates

---

## 📅 Cronograma Sugerido

```
Semana 1 (Nov 13-17):
  ✅ Sentry (15min)
  ✅ Google Analytics (10min)
  ✅ Schema.json (20min)
  ✅ Testing (45min)
  → Deploy P0 fixes

Semana 2 (Nov 20-24):
  ✅ ISR para /selo/verificar
  ✅ Admin Audit Log
  ✅ Email monitoring
  → Deploy P1 features

Semana 3+ (Nov 27+):
  ✅ PDF caching
  ✅ Open Graph
  ✅ Sitemap
  ✅ Analytics dashboard
  → Release phase 2
```

---

## 🚀 Como Começar

1. **Sentry Setup** (hoje):
   ```bash
   cd ~/Projects/Omotenashi
   npm install @sentry/nextjs
   ```

2. **Google Analytics** (hoje):
   ```bash
   npm install next-gtag
   ```

3. **Schema.json** (hoje):
   ```bash
   # Editar app/layout.tsx e app/selo/verificar/[codigo]/page.tsx
   ```

4. **Test & Deploy**:
   ```bash
   npm run test
   npm run build
   npm run deploy
   ```

---

**Next:** Implementar P0 items hoje e fazer deploy amanhã.

