import { Card, CardContent } from "@/components/ui/card"
import { Shield, Users, Clock, Award } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">About Abu Al Hadhee</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            As a dedicated Customer Service Point (CSP) operator under the State Bank of India, I provide essential
            banking services to the community of Hatsingimari and surrounding areas.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">Your Trusted Banking Partner</h3>
              <p className="text-muted-foreground leading-relaxed">
                Working as a private employee under the SBI CSP model, I am authorized to provide a wide range of
                banking services directly to customers. My role bridges the gap between traditional banking and
                community accessibility, ensuring that essential financial services are available right in your
                neighborhood.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With a commitment to customer satisfaction and financial inclusion, I help individuals and businesses
                access the banking services they need without the hassle of traveling to distant bank branches.
              </p>
            </div>

            <div className="bg-accent/50 p-6 rounded-lg border border-accent">
              <h4 className="font-semibold text-accent-foreground mb-2">SBI CSP Authorization</h4>
              <p className="text-sm text-accent-foreground/80">
                Officially authorized by State Bank of India to provide banking services under the Customer Service
                Point model, ensuring secure and reliable transactions.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <Card className="text-center">
              <CardContent className="p-6">
                <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="font-semibold text-foreground mb-2">Secure Services</h4>
                <p className="text-sm text-muted-foreground">
                  All transactions are secured with SBI's banking protocols
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="font-semibold text-foreground mb-2">Community Focus</h4>
                <p className="text-sm text-muted-foreground">
                  Serving the local community with personalized banking solutions
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="font-semibold text-foreground mb-2">Convenient Hours</h4>
                <p className="text-sm text-muted-foreground">Extended service hours for your banking convenience</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="font-semibold text-foreground mb-2">Reliable Service</h4>
                <p className="text-sm text-muted-foreground">
                  Committed to providing consistent and dependable banking services
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
