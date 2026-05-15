"use client"

import { useState, useEffect } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { HelpContent } from "@/components/help/help-content"
import { Header } from "@/components/landing-component/header"
import { Footer } from "@/components/landing-component/footer"

export function HelpPageClient() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("token")
    setIsLoggedIn(!!token)
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-primary font-medium text-lg">Loading Help...</div>
      </div>
    )
  }

  if (isLoggedIn) {
    return (
      <AppShell>
        <HelpContent />
      </AppShell>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-12">
        <HelpContent />
      </main>
      <Footer />
    </div>
  )
}
