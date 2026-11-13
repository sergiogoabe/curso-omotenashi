// Sentry (servidor e edge). Inerte enquanto SENTRY_DSN não estiver definido.
const dsn = process.env.SENTRY_DSN

export async function register() {
  if (!dsn) return
  const Sentry = await import("@sentry/nextjs")
  Sentry.init({
    dsn,
    environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV,
    tracesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1.0,
  })
}

type CaptureRequestError = typeof import("@sentry/nextjs").captureRequestError

export async function onRequestError(...args: Parameters<CaptureRequestError>) {
  if (!dsn) return
  const { captureRequestError } = await import("@sentry/nextjs")
  captureRequestError(...args)
}
