import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { TrendingUp, Users, Calendar, Tag } from 'lucide-react'
import Link from 'next/link'
import { Category } from '@/types'

interface CategorySidebarProps {
  category: Category
}

// Mock data for sidebar content
const trendingTags = [
  { name: 'Machine Learning', count: 45 },
  { name: 'Neural Networks', count: 32 },
  { name: 'Deep Learning', count: 28 },
  { name: 'Computer Vision', count: 24 },
  { name: 'NLP', count: 19 }
]

const topAuthors = [
  { 
    name: 'Sarah Chen', 
    avatar: '/placeholder.svg?height=40&width=40',
    articles: 23,
    followers: '12.5K'
  },
  { 
    name: 'Mike Johnson', 
    avatar: '/placeholder.svg?height=40&width=40',
    articles: 18,
    followers: '8.9K'
  },
  { 
    name: 'Emily Rodriguez', 
    avatar: '/placeholder.svg?height=40&width=40',
    articles: 15,
    followers: '7.2K'
  }
]

const relatedCategories = [
  { name: 'Machine Learning', slug: 'ml', count: 156 },
  { name: 'Data Science', slug: 'data-science', count: 134 },
  { name: 'Robotics', slug: 'robotics', count: 89 },
  { name: 'Computer Vision', slug: 'computer-vision', count: 67 }
]

export function CategorySidebar({ category }: CategorySidebarProps) {
  return (
    <div className="space-y-6">
      {/* Category Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="mr-2 h-5 w-5" />
            Category Stats
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">245</div>
              <div className="text-sm text-muted-foreground">Total Articles</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">12.5K</div>
              <div className="text-sm text-muted-foreground">Monthly Views</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">15</div>
              <div className="text-sm text-muted-foreground">Authors</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">Daily</div>
              <div className="text-sm text-muted-foreground">Updates</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Trending Tags */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Tag className="mr-2 h-5 w-5" />
            Trending Tags
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {trendingTags.map((tag, index) => (
              <div key={tag.name} className="flex items-center justify-between">
                <Link 
                  href={`/tag/${tag.name.toLowerCase().replace(' ', '-')}`}
                  className="text-sm hover:text-primary transition-colors"
                >
                  #{tag.name}
                </Link>
                <Badge variant="secondary" className="text-xs">
                  {tag.count}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top Authors */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="mr-2 h-5 w-5" />
            Top Authors
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topAuthors.map((author) => (
              <div key={author.name} className="flex items-center space-x-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={author.avatar || "/placeholder.svg"} alt={author.name} />
                  <AvatarFallback>
                    {author.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{author.name}</p>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <span>{author.articles} articles</span>
                    <span>•</span>
                    <span>{author.followers} followers</span>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Follow
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Related Categories */}
      <Card>
        <CardHeader>
          <CardTitle>Related Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {relatedCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <span className="text-sm">{cat.name}</span>
                <Badge variant="outline" className="text-xs">
                  {cat.count}
                </Badge>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Newsletter Signup */}
      <Card className="bg-primary/5">
        <CardHeader>
          <CardTitle className="text-lg">Stay Updated</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Get the latest {category.name.toLowerCase()} news delivered to your inbox.
          </p>
          <Button className="w-full">
            Subscribe to {category.name}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
