"use client"

import { Button } from "@/components/ui/button"
import { Phone, MapPin } from "lucide-react"

export function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="py-20 lg:py-32 bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground text-balance">Abu Al Hadhee</h1>
              <p className="text-xl lg:text-2xl text-primary font-semibold">Customer Service Point (CSP) Operator</p>
              <p className="text-lg text-muted-foreground">SBI Hatsingimari Branch</p>
            </div>

            <p className="text-lg text-foreground text-pretty leading-relaxed">
              Helping customers access essential SBI banking services with ease and reliability. Your trusted partner
              for all banking needs in Hatsingimari.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={scrollToContact} size="lg" className="text-lg px-8">
                Get Banking Services
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                Learn More
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-5 w-5 text-primary" />
                <span>+91 69019 96033</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary" />
                <span>Kharuabanda, Assam</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 bg-gradient-to-br from-primary/20 to-accent/30 rounded-full flex items-center justify-center">
                <img
                  src="/img.jpg"
                  alt="Abu Al Hadhee - CSP Operator"
                  className="w-72 h-72 rounded-full object-cover border-4 border-background shadow-xl"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full font-semibold shadow-lg">
                SBI Authorized
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
