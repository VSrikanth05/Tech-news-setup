import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, User, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const featuredArticles = [
  {
    id: 1,
    title: "The Future of AI: How Machine Learning is Transforming Industries",
    excerpt: "Explore the latest developments in artificial intelligence and their impact on various sectors from healthcare to finance.",
    category: "AI",
    author: "Sarah Chen",
    publishedAt: "2024-01-15",
    readTime: "5 min read",
    image: "/ai-technology.png",
    featured: true
  },
  {
    id: 2,
    title: "Apple's Latest iPhone 15 Pro: A Comprehensive Review",
    excerpt: "Deep dive into Apple's newest flagship smartphone with detailed analysis of features, performance, and value.",
    category: "Gadgets",
    author: "Mike Johnson",
    publishedAt: "2024-01-14",
    readTime: "8 min read",
    image: "/iphone-15-pro-review.png",
    featured: false
  },
  {
    id: 3,
    title: "Startup Funding Reaches Record High in Q4 2023",
    excerpt: "Analysis of the latest funding trends and what they mean for the startup ecosystem in 2024.",
    category: "Startups",
    author: "Emily Rodriguez",
    publishedAt: "2024-01-13",
    readTime: "6 min read",
    image: "/startup-funding-investment-business.png",
    featured: false
  }
]

export function FeaturedArticles() {
  const mainArticle = featuredArticles.find(article => article.featured)
  const sideArticles = featuredArticles.filter(article => !article.featured)

  return (
    <section className="py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Featured Stories</h2>
          <p className="text-muted-foreground mt-2">
            Hand-picked articles from our editorial team
          </p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/articles">
            View All Articles
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Featured Article */}
        {mainArticle && (
          <Card className="lg:col-span-2 overflow-hidden">
            <div className="relative aspect-video">
              <Image
                src={mainArticle.image || "/placeholder.svg"}
                alt={mainArticle.title}
                fill
                className="object-cover"
              />
              <Badge className="absolute top-4 left-4">
                {mainArticle.category}
              </Badge>
            </div>
            <CardHeader className="space-y-4">
              <h3 className="text-2xl font-bold leading-tight hover:text-primary transition-colors">
                <Link href={`/article/${mainArticle.id}`}>
                  {mainArticle.title}
                </Link>
              </h3>
              <p className="text-muted-foreground">
                {mainArticle.excerpt}
              </p>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <User className="h-4 w-4" />
                  <span>{mainArticle.author}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{mainArticle.readTime}</span>
                </div>
              </div>
            </CardHeader>
          </Card>
        )}

        {/* Side Articles */}
        <div className="space-y-6">
          {sideArticles.map((article) => (
            <Card key={article.id} className="overflow-hidden">
              <div className="flex">
                <div className="relative w-24 h-24 flex-shrink-0">
                  <Image
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="flex-1 p-4">
                  <Badge variant="secondary" className="mb-2 text-xs">
                    {article.category}
                  </Badge>
                  <h4 className="font-semibold text-sm leading-tight mb-2 hover:text-primary transition-colors">
                    <Link href={`/article/${article.id}`}>
                      {article.title}
                    </Link>
                  </h4>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <span>{article.author}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
