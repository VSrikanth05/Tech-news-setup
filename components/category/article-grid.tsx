import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Clock, User, Eye, Heart, Bookmark, Share2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Article, Category } from '@/types'
import { formatRelativeTime } from '@/lib/utils'

interface ArticleGridProps {
  articles: Article[]
  category: Category
  sort: string
  filter: string
}

export function ArticleGrid({ articles, category, sort, filter }: ArticleGridProps) {
  if (articles.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📰</div>
        <h3 className="text-xl font-semibold mb-2">No articles found</h3>
        <p className="text-muted-foreground">
          Try adjusting your filters or check back later for new content.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">
          {category.name} Articles
        </h2>
        <p className="text-muted-foreground">
          {articles.length} articles found
        </p>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((article, index) => (
          <ArticleCard 
            key={article.id} 
            article={article} 
            featured={index === 0}
          />
        ))}
      </div>
    </div>
  )
}

function ArticleCard({ article, featured }: { article: Article; featured?: boolean }) {
  return (
    <Card className={`overflow-hidden hover:shadow-lg transition-all duration-200 ${
      featured ? 'md:col-span-2' : ''
    }`}>
      <div className={`relative ${featured ? 'aspect-[2/1]' : 'aspect-video'}`}>
        <Image
          src={article.image || '/placeholder.svg?height=400&width=600'}
          alt={article.title}
          fill
          className="object-cover"
        />
        <div className="absolute top-4 left-4 flex items-center space-x-2">
          <Badge variant="secondary">
            {article.category.name}
          </Badge>
          {article.featured && (
            <Badge variant="default">Featured</Badge>
          )}
          {article.trending && (
            <Badge variant="destructive">Trending</Badge>
          )}
        </div>
      </div>

      <CardHeader className="space-y-4">
        <h3 className={`font-bold leading-tight hover:text-primary transition-colors ${
          featured ? 'text-2xl' : 'text-lg'
        }`}>
          <Link href={`/article/${article.slug}`}>
            {article.title}
          </Link>
        </h3>
        
        <p className="text-muted-foreground line-clamp-2">
          {article.excerpt}
        </p>

        {/* Author and Meta */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={article.author.avatar || "/placeholder.svg"} alt={article.author.name} />
              <AvatarFallback>
                {article.author.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">{article.author.name}</p>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{formatRelativeTime(article.publishedAt)}</span>
                <span>•</span>
                <span>{article.readTime} min read</span>
              </div>
            </div>
          </div>

          {/* Article Stats */}
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Eye className="h-4 w-4" />
              <span>{article.views}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Heart className="h-4 w-4" />
              <span>{article.likes}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center space-x-2">
            {article.tags.slice(0, 2).map((tag) => (
              <Badge key={tag.id} variant="outline" className="text-xs">
                {tag.name}
              </Badge>
            ))}
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Bookmark className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
    </Card>
  )
}
