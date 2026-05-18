"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  HelpCircle,
  Package,
  Building2,
  Trophy,
  Shield,
  MessageCircle,
  Mail,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const faqs = [
  {
    category: "For Donors",
    icon: Package,
    questions: [
      {
        q: "How do I create a food listing?",
        a: "Navigate to 'Add Food' from your dashboard. Provide the name, category, quantity, and expiry time. Our AI will automatically suggest the best nearby NGO to receive your donation.",
      },
      {
        q: "What kind of food is acceptable?",
        a: "We accept raw produce, cooked meals, and packaged goods. All items must be within their expiry period and safe for consumption. Our AI quality checker helps verify this during listing.",
      },
      {
        q: "Is there a minimum quantity for donations?",
        a: "No! Whether it's a single meal or a bulk donation from a restaurant, every bit helps reduce waste and feed the hungry.",
      },
    ],
  },
  {
    category: "For NGOs",
    icon: Building2,
    questions: [
      {
        q: "How do we receive food?",
        a: "Once you register and get verified, you'll appear in our AI matching system. When a donor lists food nearby that matches your capacity and needs, you'll receive an instant notification.",
      },
      {
        q: "Is there a cost for NGOs?",
        a: "FoodShare AI is completely free for verified NGOs. Our mission is to facilitate the redistribution of surplus food at no cost to our partners.",
      },
    ],
  },
  {
    category: "AI Matching Logic",
    icon: Shield,
    questions: [
      {
        q: "How does the AI choose the 'Best NGO'?",
        a: "Our algorithm considers three main factors: Proximity (to reduce transport time), Urgency (based on food expiry), and Capacity (ensuring the NGO can handle the quantity).",
      },
      {
        q: "What is the NLP Urgency Score?",
        a: "We use Natural Language Processing to analyze your food description. If you mention words like 'urgent' or 'spoil soon', the system boosts the priority of that listing.",
      },
    ],
  },
  {
    category: "Impact & Rewards",
    icon: Trophy,
    questions: [
      {
        q: "What is the Contribution Score?",
        a: "It's a gamified metric that tracks your impact. You earn points for every successful donation, which helps you climb the community leaderboard and earn badges.",
      },
    ],
  },
  {
    category: "Troubleshooting & Tech",
    icon: Shield,
    questions: [
      {
        q: "Why is the backend not connecting?",
        a: "Ensure your MongoDB IP whitelist includes your current IP address. If using Windows, try using the direct shard connection string instead of the SRV record to resolve DNS issues. Check your .env for a valid MONGO_URI.",
      },
      {
        q: "How do I fix profile update or photo upload errors?",
        a: "Verify that your Cloudinary credentials (Cloud Name, API Key, API Secret) are correctly set in the .env file. The system requires valid credentials to process image transformations. If photo upload fails, text-only updates may still proceed if configured.",
      },
      {
        q: "What should I do about 'favicon.ico' errors in the console?",
        a: "The project uses an SVG-based favicon. This warning is common in development; we have mapped the icon to placeholder-logo.svg in the layout.tsx file to resolve this for browsers.",
      },
    ],
  },
  {
    category: "Contribution & Support",
    icon: MessageCircle,
    questions: [
      {
        q: "How can I contribute to this project?",
        a: "We welcome contributions! Check our CONTRIBUTING.md file on GitHub. You can help by improving the AI matching algorithm, enhancing the UI, or reporting bugs in the issues tracker.",
      },
      {
        q: "I need technical support, who do I contact?",
        a: "For immediate issues, you can reach out via the 'Help' section in your dashboard or email us at support@foodshareai.com. We also have a community Discord for developers.",
      },
    ],
  },
]

export function FAQContent() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-primary/10 mb-2">
          <HelpCircle className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Frequently Asked <span className="text-primary">Questions</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Everything you need to know about FoodShare AI. Can't find the answer? 
          <span className="text-primary font-medium cursor-pointer hover:underline ml-1"> Contact our team.</span>
        </p>
      </div>

      <div className="grid gap-8">
        {faqs.map((category, catIndex) => (
          <section key={catIndex} className="space-y-4">
            <div className="flex items-center gap-3 px-2">
              <div className="p-2 rounded-lg bg-secondary">
                <category.icon className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">{category.category}</h2>
            </div>
            
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
              <CardContent className="p-0">
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((faq, index) => (
                    <AccordionItem 
                      key={index} 
                      value={`item-${catIndex}-${index}`}
                      className="border-b border-border/50 last:border-0 px-6 py-1 hover:bg-secondary/20 transition-colors"
                    >
                      <AccordionTrigger className="text-left font-medium text-lg py-4 hover:no-underline">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </section>
        ))}
      </div>

      <Card className="bg-primary text-primary-foreground border-none shadow-2xl shadow-primary/20 overflow-hidden relative">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 h-40 w-40 bg-white/10 rounded-full blur-3xl" />
        <CardContent className="p-8 sm:p-12 relative z-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center sm:text-left">
              <h3 className="text-2xl font-bold">Still have questions?</h3>
              <p className="opacity-90 text-lg">We're here to help you make a difference.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button size="lg" variant="secondary" className="font-semibold gap-2">
                <Mail className="h-5 w-5" />
                Email Support
              </Button>
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold gap-2">
                <MessageCircle className="h-5 w-5" />
                Live Chat
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
