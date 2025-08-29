import { Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted py-12 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">SBI</span>
              </div>
              <span className="font-semibold text-lg text-foreground">Abu Al Hadhee</span>
            </div>
            <p className="text-muted-foreground text-sm text-pretty">
              Your trusted SBI Customer Service Point operator in Hatsingimari, providing essential banking services to
              the community.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Quick Contact</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>+91 69019 96033</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>abualhadhee@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Hatsingimari, Assam, India</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Services</h4>
            <div className="grid grid-cols-2 gap-1 text-sm text-muted-foreground">
              <span>Account Opening</span>
              <span>Cash Services</span>
              <span>Money Transfer</span>
              <span>AEPS Services</span>
              <span>Bill Payments</span>
              <span>Insurance</span>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 Abu Al Hadhee | SBI CSP – Hatsingimari Branch. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Authorized Customer Service Point under State Bank of India
          </p>
        </div>
      </div>
    </footer>
  )
}
