import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, User, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const recommendedArticles = [
  {
    id: 1,
    title: 'GPT-5 Breakthrough: What This Means for AI Development',
    excerpt: 'OpenAI\'s latest model shows unprecedented capabilities in reasoning and creativity.',
    category: 'AI',
    author: 'Sarah Chen',
    publishedAt: '2 hours ago',
    readTime: '5 min read',
    image: '/ai-technology.png'
  },
  {
    id: 2,
    title: 'The Rise of Quantum Computing in 2024',
    excerpt: 'Major tech companies are making significant investments in quantum technology.',
    category: 'Hardware',
    author: 'Mike Johnson',
    publishedAt: '4 hours ago',
    readTime: '7 min read',
    image: '/quantum-computing.png'
  }
]

export function PersonalizedFeed() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recommended for You</CardTitle>
        <Button variant="outline" size="sm" asChild>
          <Link href="/dashboard/feed">
            View All
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {recommendedArticles.map((article) => (
          <div key={article.id} className="flex space-x-4">
            <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
              <Image
                src={article.image || '/placeholder.svg'}
                alt={article.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="text-xs">
                  {article.category}
                </Badge>
              </div>
              <h3 className="font-semibold leading-tight hover:text-primary transition-colors">
                <Link href={`/article/${article.id}`}>
                  {article.title}
                </Link>
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {article.excerpt}
              </p>
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <User className="h-3 w-3" />
                  <span>{article.author}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{article.publishedAt}</span>
                </div>
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
