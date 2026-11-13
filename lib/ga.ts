/**
 * Google Analytics 4 — helpers de eventos (client-side).
 * Todas as funções são no-op sem NEXT_PUBLIC_GA_MEASUREMENT_ID ou fora do browser.
 */

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ""

type GtagParams = Record<string, unknown>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

function gtag(...args: unknown[]) {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined" || !window.gtag) return
  window.gtag(...args)
}

export const pageview = (path: string) => {
  gtag("event", "page_view", {
    page_path: path,
    page_location: typeof window !== "undefined" ? window.location.href : undefined,
  })
}

export const trackEvent = (name: string, params: GtagParams = {}) => {
  gtag("event", name, params)
}

// Eventos específicos do Omotenashi (nomes recomendados do GA4 quando aplicável)
export const trackSeloCheckout = (tier: string, value: number) =>
  trackEvent("begin_checkout", {
    currency: "BRL",
    value,
    items: [{ item_id: `selo-${tier}`, item_name: `Selo Omotenashi ${tier}`, price: value, quantity: 1 }],
  })
