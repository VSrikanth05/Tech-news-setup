import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowRight, Clock } from 'lucide-react'
import Link from 'next/link'

const allCategories = [
  {
    name: 'Artificial Intelligence',
    slug: 'ai',
    description: 'Machine learning, neural networks, and AI breakthroughs',
    icon: '🤖',
    articles: 245,
    lastUpdated: '2 hours ago',
    color: 'bg-purple-500/10 text-purple-700 dark:text-purple-300',
    featured: true
  },
  {
    name: 'Gadgets & Hardware',
    slug: 'gadgets',
    description: 'Latest devices, reviews, and hardware innovations',
    icon: '📱',
    articles: 189,
    lastUpdated: '4 hours ago',
    color: 'bg-blue-500/10 text-blue-700 dark:text-blue-300',
    featured: true
  },
  {
    name: 'Software & Development',
    slug: 'software',
    description: 'Programming, frameworks, and developer tools',
    icon: '💻',
    articles: 156,
    lastUpdated: '6 hours ago',
    color: 'bg-green-500/10 text-green-700 dark:text-green-300',
    featured: true
  },
  {
    name: 'Startups & Business',
    slug: 'startups',
    description: 'Funding news, startup stories, and business insights',
    icon: '🚀',
    articles: 134,
    lastUpdated: '8 hours ago',
    color: 'bg-orange-500/10 text-orange-700 dark:text-orange-300',
    featured: true
  },
  {
    name: 'Cybersecurity',
    slug: 'security',
    description: 'Security threats, privacy, and protection strategies',
    icon: '🔒',
    articles: 98,
    lastUpdated: '12 hours ago',
    color: 'bg-red-500/10 text-red-700 dark:text-red-300'
  },
  {
    name: 'Gaming',
    slug: 'gaming',
    description: 'Gaming industry, reviews, and esports coverage',
    icon: '🎮',
    articles: 87,
    lastUpdated: '1 day ago',
    color: 'bg-pink-500/10 text-pink-700 dark:text-pink-300'
  },
  {
    name: 'Cloud Computing',
    slug: 'cloud',
    description: 'Cloud services, infrastructure, and enterprise solutions',
    icon: '☁️',
    articles: 76,
    lastUpdated: '1 day ago',
    color: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
  },
  {
    name: 'Hardware Components',
    slug: 'hardware',
    description: 'Processors, graphics cards, and tech specifications',
    icon: '🔧',
    articles: 65,
    lastUpdated: '2 days ago',
    color: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-300'
  },
  {
    name: 'Mobile Technology',
    slug: 'mobile',
    description: 'Smartphones, apps, and mobile innovations',
    icon: '📲',
    articles: 54,
    lastUpdated: '2 days ago',
    color: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
  },
  {
    name: 'Blockchain & Crypto',
    slug: 'blockchain',
    description: 'Cryptocurrency, blockchain technology, and Web3',
    icon: '⛓️',
    articles: 43,
    lastUpdated: '3 days ago',
    color: 'bg-amber-500/10 text-amber-700 dark:text-amber-300'
  },
  {
    name: 'Internet of Things',
    slug: 'iot',
    description: 'Connected devices, smart homes, and IoT innovations',
    icon: '🌐',
    articles: 32,
    lastUpdated: '3 days ago',
    color: 'bg-teal-500/10 text-teal-700 dark:text-teal-300'
  },
  {
    name: 'Space Technology',
    slug: 'space',
    description: 'Space exploration, satellites, and aerospace tech',
    icon: '🛰️',
    articles: 21,
    lastUpdated: '4 days ago',
    color: 'bg-violet-500/10 text-violet-700 dark:text-violet-300'
  }
]

export function CategoriesGrid() {
  return (
    <section>
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight mb-2">
          All Categories
        </h2>
        <p className="text-muted-foreground">
          Comprehensive coverage across all technology sectors
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {allCategories.map((category) => (
          <Card 
            key={category.slug} 
            className={`h-full hover:shadow-lg transition-all duration-200 hover:-translate-y-1 ${
              category.featured ? 'ring-2 ring-primary/20' : ''
            }`}
          >
            <CardContent className="p-6 h-full flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${category.color}`}>
                  <span className="text-2xl">{category.icon}</span>
                </div>
                {category.featured && (
                  <Badge variant="default" className="text-xs">
                    Featured
                  </Badge>
                )}
              </div>

              <div className="flex-1">
                <h3 className="font-bold text-lg mb-2 leading-tight">
                  {category.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {category.description}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-1 text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{category.lastUpdated}</span>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {category.articles} articles
                  </Badge>
                </div>

                <Button asChild className="w-full" variant="outline">
                  <Link href={`/category/${category.slug}`}>
                    Explore {category.name}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
