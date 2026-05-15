"use client"

import { useState, useEffect } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { FAQContent } from "@/components/faq/faq-content"
import { Header } from "@/components/landing-component/header"
import { Footer } from "@/components/landing-component/footer"
import Link from "next/link"

export function FAQPageClient() {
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
        <div className="animate-pulse text-primary font-medium text-lg">Loading FAQ...</div>
      </div>
    )
  }

  if (isLoggedIn) {
    return (
      <AppShell>
        <FAQContent />
      </AppShell>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-12">
        <FAQContent />
      </main>
      <Footer />
    </div>
  )
}
