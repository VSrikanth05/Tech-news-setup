import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, Users, Calendar } from 'lucide-react'
import Link from 'next/link'

const popularCategories = [
  {
    name: 'Artificial Intelligence',
    slug: 'ai',
    description: 'Latest AI developments and machine learning breakthroughs',
    icon: '🤖',
    articles: 245,
    weeklyGrowth: '+12%',
    subscribers: '15.2K',
    color: 'bg-purple-500/10 text-purple-700 dark:text-purple-300'
  },
  {
    name: 'Startups & Business',
    slug: 'startups',
    description: 'Startup news, funding rounds, and business insights',
    icon: '🚀',
    articles: 189,
    weeklyGrowth: '+8%',
    subscribers: '12.8K',
    color: 'bg-orange-500/10 text-orange-700 dark:text-orange-300'
  },
  {
    name: 'Gadgets & Hardware',
    slug: 'gadgets',
    description: 'Reviews and news about the latest tech gadgets',
    icon: '📱',
    articles: 156,
    weeklyGrowth: '+15%',
    subscribers: '18.5K',
    color: 'bg-blue-500/10 text-blue-700 dark:text-blue-300'
  }
]

export function PopularCategories() {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Most Popular</h2>
          <p className="text-muted-foreground mt-2">
            Categories with the highest engagement this week
          </p>
        </div>
        <Badge variant="secondary" className="flex items-center">
          <TrendingUp className="mr-1 h-3 w-3" />
          Trending
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {popularCategories.map((category, index) => (
          <Link key={category.slug} href={`/category/${category.slug}`}>
            <Card className="h-full hover:shadow-lg transition-all duration-200 hover:-translate-y-1 relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <Badge variant="destructive" className="text-xs">
                  #{index + 1}
                </Badge>
              </div>
              
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className={`p-4 rounded-xl ${category.color} w-fit`}>
                    <span className="text-3xl">{category.icon}</span>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {category.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <div className="font-semibold text-sm">{category.articles}</div>
                      <div className="text-xs text-muted-foreground">Articles</div>
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-sm text-green-600">
                        {category.weeklyGrowth}
                      </div>
                      <div className="text-xs text-muted-foreground">Growth</div>
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-sm">{category.subscribers}</div>
                      <div className="text-xs text-muted-foreground">Followers</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}
