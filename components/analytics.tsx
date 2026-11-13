"use client"

import Script from "next/script"
import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { GA_MEASUREMENT_ID, pageview } from "@/lib/ga"

/**
 * Google Analytics 4 (gtag.js). Só carrega quando NEXT_PUBLIC_GA_MEASUREMENT_ID
 * está definido. A primeira page_view é enviada pelo `gtag('config')`; as
 * navegações client-side seguintes são reportadas pelo efeito abaixo.
 */
export function Analytics() {
  const pathname = usePathname()
  const firstRender = useRef(true)

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    pageview(pathname)
  }, [pathname])

  if (!GA_MEASUREMENT_ID) return null

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`}
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', ${JSON.stringify(GA_MEASUREMENT_ID)});`}
      </Script>
    </>
  )
}
