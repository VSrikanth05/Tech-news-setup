import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Mail, CheckCircle, Users, Zap } from 'lucide-react'

const benefits = [
  {
    icon: Zap,
    title: "Breaking News First",
    description: "Get notified about major tech developments before they trend"
  },
  {
    icon: Users,
    title: "Curated Content",
    description: "Hand-picked articles by our expert editorial team"
  },
  {
    icon: CheckCircle,
    title: "No Spam Promise",
    description: "Quality over quantity - only valuable content in your inbox"
  }
]

export function NewsletterSignup() {
  return (
    <section className="py-12">
      <Card className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <CardHeader className="text-center pb-6">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <Mail className="h-8 w-8 text-primary" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold mb-2">
            Stay in the Tech Loop
          </CardTitle>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join 50,000+ tech enthusiasts getting the best stories delivered to their inbox. 
            No spam, just pure tech goodness.
          </p>
        </CardHeader>
        
        <CardContent className="space-y-8">
          {/* Newsletter Form */}
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="flex-1"
              />
              <Button size="lg" className="sm:w-auto">
                Subscribe Free
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              Free forever. Unsubscribe anytime.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center space-y-3">
                <div className="flex justify-center">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <benefit.icon className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <h3 className="font-semibold">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          {/* Social Proof */}
          <div className="text-center space-y-4">
            <div className="flex justify-center space-x-2">
              <Badge variant="secondary">50K+ Subscribers</Badge>
              <Badge variant="secondary">4.9★ Rating</Badge>
              <Badge variant="secondary">Weekly Digest</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              Trusted by developers, founders, and tech leaders worldwide
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
