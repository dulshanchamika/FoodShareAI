import type { Metadata } from "next"
import { FAQPageClient } from "@/components/faq/faq-page-client"

export const metadata: Metadata = {
  title: "FAQ | FoodShare AI",
  description: "Frequently Asked Questions about FoodShare AI - Connecting donors with NGOs to reduce food waste.",
}

export default function FAQPage() {
  return <FAQPageClient />
}

