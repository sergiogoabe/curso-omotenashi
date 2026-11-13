"use client"

import { SessionProvider } from "next-auth/react"
import { Analytics } from "@/components/analytics"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <Analytics />
      {children}
    </SessionProvider>
  )
}
