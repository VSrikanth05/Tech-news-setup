import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Bookmark, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const bookmarkedArticles = [
  {
    id: 1,
    title: 'Advanced React Patterns',
    category: 'Software',
    readTime: '8 min read'
  },
  {
    id: 2,
    title: 'AI Ethics in 2024',
    category: 'AI',
    readTime: '6 min read'
  },
  {
    id: 3,
    title: 'Startup Valuation Guide',
    category: 'Business',
    readTime: '12 min read'
  }
]

export function BookmarkedArticles() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center">
          <Bookmark className="mr-2 h-5 w-5" />
          Bookmarks
        </CardTitle>
        <Button variant="outline" size="sm" asChild>
          <Link href="/dashboard/bookmarks">
            View All
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {bookmarkedArticles.map((article) => (
          <div key={article.id} className="space-y-2">
            <h4 className="text-sm font-medium leading-tight hover:text-primary transition-colors">
              <Link href={`/article/${article.id}`}>
                {article.title}
              </Link>
            </h4>
            <div className="flex items-center justify-between">
              <Badge variant="secondary" className="text-xs">
                {article.category}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {article.readTime}
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
