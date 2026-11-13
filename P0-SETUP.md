# P0 — Sentry, Google Analytics e JSON-LD

Tudo fica **inerte** até as variáveis abaixo serem definidas na Vercel (Settings → Environment Variables → Production). Depois de configurar, faça um novo deploy (as `NEXT_PUBLIC_*` são embutidas no build).

## Variáveis

```bash
# Sentry — servidor/edge (instrumentation.ts)
SENTRY_DSN=https://<key>@<org>.ingest.sentry.io/<project-id>
# Sentry — browser (instrumentation-client.ts); normalmente o mesmo DSN
NEXT_PUBLIC_SENTRY_DSN=https://<key>@<org>.ingest.sentry.io/<project-id>
# Opcional: upload de source maps no build
SENTRY_ORG=<org-slug>
SENTRY_PROJECT=<project-slug>
SENTRY_AUTH_TOKEN=<token com escopo project:releases>

# Google Analytics 4
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

## Como funciona

### Sentry (`@sentry/nextjs` 11)
- `instrumentation.ts`: `Sentry.init` no servidor/edge e `onRequestError` (erros de Server Components, rotas e middleware).
- `instrumentation-client.ts`: `Sentry.init` no browser e instrumentação de navegação (`onRouterTransitionStart`). Sem `NEXT_PUBLIC_SENTRY_DSN` o código é eliminado do bundle.
- `app/error.tsx`: envia ao Sentry os erros capturados pelo error boundary.
- `next.config.js`: `withSentryConfig` só é aplicado quando há DSN; cria o túnel `/monitoring` (contorna bloqueadores de anúncio) e faz upload de source maps se `SENTRY_AUTH_TOKEN` existir.
- Session Replay **não** está ativado (peso no bundle e LGPD). Se quiser, adicionar `Sentry.replayIntegration({ maskAllText: true, blockAllMedia: true })` em `instrumentation-client.ts`.

### Google Analytics 4
- `components/analytics.tsx` (montado em `app/providers.tsx`, dentro do `SessionProvider`): carrega o gtag.js e reporta `page_view` nas navegações client-side.
- `lib/ga.ts`: `trackEvent(name, params)` e `trackSeloCheckout(tier, value)` → evento `begin_checkout` (BRL), disparado em `/selo/checkout` quando o PIX é gerado.
- Atenção LGPD: GA coleta dados de navegação; mencionar na `/privacidade` e avaliar banner de consentimento.

### JSON-LD (schema.org)
- `lib/schema.ts` + `components/schema-renderer.tsx`. URLs derivam de `NEXT_PUBLIC_APP_URL`.
- `Organization` em todas as páginas (`app/layout.tsx`).
- `EducationalOccupationalCredential` em `/selo/verificar/<código>`, apenas para selos válidos.
- `serializeJsonLd` escapa `<`, `>` e `&` (o nome da empresa vem do banco).

## Verificação pós-deploy
1. Sentry: forçar um erro de teste e conferir em Issues.
2. GA: Admin → DebugView / Tempo real ao navegar pelo site.
3. JSON-LD: https://search.google.com/test/rich-results com a home e um link de verificação de selo.
