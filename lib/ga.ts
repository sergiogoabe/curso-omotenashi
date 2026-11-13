/**
 * Google Analytics - Event tracking
 * Carrega gtag.js dinamicamente
 */

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ''

declare global {
  interface Window {
    dataLayer: Record<string, any>[]
    gtag: (...args: any[]) => void
  }
}

export const pageview = (url: string) => {
  if (!GA_MEASUREMENT_ID) return
  
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: url,
    })
  }
}

export const trackEvent = (
  action: string,
  category: string,
  label: string,
  value?: number
) => {
  if (!GA_MEASUREMENT_ID) return
  
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    })
  }
}

// Eventos específicos para Omotenashi
export const trackSeloCheckout = (tier: string) => trackEvent('view_item', 'seal', `checkout_${tier}`)
export const trackSeloPurchase = (tier: string, value: number) => trackEvent('purchase', 'seal', `purchase_${tier}`, Math.round(value * 100))
export const trackCourseEnroll = (lessonId: string) => trackEvent('view_item', 'course', `lesson_${lessonId}`)
export const trackCertificateView = (codigo: string) => trackEvent('view_item', 'certificate', `verify_${codigo}`)
