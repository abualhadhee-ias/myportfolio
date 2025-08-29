import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { UserPlus, Banknote, Send, Fingerprint, Receipt, CreditCard, Shield, Building } from "lucide-react"

const services = [
  {
    icon: UserPlus,
    title: "Account Opening Assistance",
    description: "Help customers open new SBI savings and current accounts with proper documentation guidance.",
  },
  {
    icon: Banknote,
    title: "Cash Deposit & Withdrawal",
    description: "Secure cash transactions including deposits and withdrawals with instant processing.",
  },
  {
    icon: Send,
    title: "Money Transfer (Domestic)",
    description: "Fast and secure domestic money transfers to any bank account across India.",
  },
  {
    icon: Fingerprint,
    title: "Aadhaar Enabled Payment Service (AEPS)",
    description: "Biometric-based banking services using Aadhaar authentication for secure transactions.",
  },
  {
    icon: Receipt,
    title: "Balance Enquiry & Mini Statement",
    description: "Instant balance checking and mini statement printing for account holders.",
  },
  {
    icon: CreditCard,
    title: "Utility Bill Payments",
    description: "Pay electricity, water, gas, and other utility bills conveniently through our service.",
  },
  {
    icon: Shield,
    title: "Insurance Services",
    description: "Assistance with SBI life insurance policies and premium payments.",
  },
  {
    icon: Building,
    title: "Pension Services",
    description: "Support for pension-related services and government scheme enrollments.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">Banking Services Offered</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Comprehensive banking solutions available at your doorstep through our SBI Customer Service Point in
            Hatsingimari.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-lg text-balance">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground text-center text-pretty leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-accent/50 border border-accent rounded-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-xl font-semibold text-accent-foreground mb-4">Need a Service Not Listed?</h3>
            <p className="text-accent-foreground/80 mb-6 text-pretty">
              Our services are continuously expanding. Contact us to inquire about additional banking services that may
              be available through our SBI CSP.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center gap-2 text-accent-foreground">
                <span className="font-medium">Operating Hours:</span>
                <span>Monday - Saturday, 9:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
