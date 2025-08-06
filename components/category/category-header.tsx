import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Search, Filter, TrendingUp, Clock, Star } from 'lucide-react'
import { Category } from '@/types'

interface CategoryHeaderProps {
  category: Category
  totalArticles: number
}

export function CategoryHeader({ category, totalArticles }: CategoryHeaderProps) {
  const getCategoryIcon = (slug: string) => {
    const icons = {
      ai: '🤖',
      gadgets: '📱',
      software: '💻',
      startups: '🚀',
      security: '🔒',
      gaming: '🎮',
      cloud: '☁️',
      hardware: '🔧'
    }
    return icons[slug as keyof typeof icons] || '📰'
  }

  return (
    <div className="space-y-6">
      {/* Category Header */}
      <div className="text-center space-y-4">
        <div className="text-6xl mb-4">
          {getCategoryIcon(category.slug)}
        </div>
        <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">
          {category.name}
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          {category.description}
        </p>
        <div className="flex items-center justify-center space-x-4">
          <Badge variant="secondary" className="text-sm">
            {totalArticles} articles
          </Badge>
          <Badge variant="outline" className="text-sm">
            Updated daily
          </Badge>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder={`Search ${category.name.toLowerCase()} articles...`}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center space-x-4">
            <Select defaultValue="latest">
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">
                  <div className="flex items-center">
                    <Clock className="mr-2 h-4 w-4" />
                    Latest
                  </div>
                </SelectItem>
                <SelectItem value="popular">
                  <div className="flex items-center">
                    <TrendingUp className="mr-2 h-4 w-4" />
                    Popular
                  </div>
                </SelectItem>
                <SelectItem value="featured">
                  <div className="flex items-center">
                    <Star className="mr-2 h-4 w-4" />
                    Featured
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="all">
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
