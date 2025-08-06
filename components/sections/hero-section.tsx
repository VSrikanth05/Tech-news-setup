import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit">
                <TrendingUp className="w-3 h-3 mr-1" />
                Latest Tech Updates
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
                Stay Ahead of the{' '}
                <span className="text-primary">Tech Curve</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Get personalized tech news, AI insights, and startup stories delivered 
                to your feed. Join thousands of tech enthusiasts staying informed.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <Link href="/signup">
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/categories">
                  Explore Categories
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-8 border-t">
              <div>
                <div className="text-2xl font-bold">50K+</div>
                <div className="text-sm text-muted-foreground">Daily Readers</div>
              </div>
              <div>
                <div className="text-2xl font-bold">1000+</div>
                <div className="text-sm text-muted-foreground">Articles Weekly</div>
              </div>
              <div>
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-sm text-muted-foreground">News Updates</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
              <Image
                src="/tech-dashboard.png"
                alt="Tech News Dashboard"
                fill
                className="object-cover"
                priority
              />
              {/* Floating Cards */}
              <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                <div className="text-sm font-medium">Breaking News</div>
                <div className="text-xs text-muted-foreground">AI Revolution Continues</div>
              </div>
              <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                <div className="text-sm font-medium">Trending</div>
                <div className="text-xs text-muted-foreground">Startup Funding Up 40%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
