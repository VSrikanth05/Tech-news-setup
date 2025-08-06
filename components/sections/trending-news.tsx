import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { TrendingUp, Clock, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const trendingArticles = [
  {
    id: 1,
    title: "OpenAI Announces GPT-5 with Revolutionary Capabilities",
    category: "AI",
    publishedAt: "2 hours ago",
    views: "12.5K",
    image: "/openai-gpt-5-ai.png",
    trending: true
  },
  {
    id: 2,
    title: "Tesla's New Cybertruck Delivery Numbers Exceed Expectations",
    category: "Automotive",
    publishedAt: "4 hours ago",
    views: "8.9K",
    image: "/tesla-cybertruck-ev.png",
    trending: true
  },
  {
    id: 3,
    title: "Microsoft Acquires AI Startup for $2.1 Billion",
    category: "Business",
    publishedAt: "6 hours ago",
    views: "7.2K",
    image: "/microsoft-ai-acquisition.png",
    trending: true
  },
  {
    id: 4,
    title: "New iPhone 16 Leaks Reveal Surprising Design Changes",
    category: "Mobile",
    publishedAt: "8 hours ago",
    views: "6.8K",
    image: "/iphone-16-leak.png",
    trending: true
  },
  {
    id: 5,
    title: "Quantum Computing Breakthrough Achieved by Google",
    category: "Science",
    publishedAt: "10 hours ago",
    views: "5.4K",
    image: "/google-quantum-breakthrough.png",
    trending: true
  }
]

export function TrendingNews() {
  return (
    <section className="py-12">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-2">
          <TrendingUp className="h-6 w-6 text-primary" />
          <h2 className="text-3xl font-bold tracking-tight">Trending Now</h2>
        </div>
        <Button variant="outline" asChild>
          <Link href="/trending">
            View All Trending
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {trendingArticles.map((article, index) => (
          <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-all duration-200">
            <div className="relative">
              <div className="relative aspect-video">
                <Image
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute top-2 left-2 flex items-center space-x-2">
                <Badge variant="destructive" className="text-xs">
                  #{index + 1}
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  {article.category}
                </Badge>
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold text-sm leading-tight mb-3 line-clamp-3 hover:text-primary transition-colors">
                <Link href={`/article/${article.id}`}>
                  {article.title}
                </Link>
              </h3>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{article.publishedAt}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <TrendingUp className="h-3 w-3" />
                  <span>{article.views} views</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
