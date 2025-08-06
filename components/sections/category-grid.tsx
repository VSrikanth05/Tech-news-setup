import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Brain, Smartphone, Code, Rocket, Shield, Gamepad2, Cloud } from 'lucide-react'
import Link from 'next/link'

const categories = [
  {
    name: 'Artificial Intelligence',
    slug: 'ai',
    description: 'Latest AI developments and machine learning breakthroughs',
    icon: Brain,
    articleCount: 245,
    color: 'bg-purple-500/10 text-purple-700 dark:text-purple-300'
  },
  {
    name: 'Machine Learning',
    slug: 'ml',
    description: 'ML algorithms, deep learning, and AI model development',
    icon: Brain,
    articleCount: 189,
    color: 'bg-purple-600/10 text-purple-800 dark:text-purple-200'
  },
  {
    name: 'Gadgets & Hardware',
    slug: 'gadgets',
    description: 'Reviews and news about the latest tech gadgets',
    icon: Smartphone,
    articleCount: 156,
    color: 'bg-blue-500/10 text-blue-700 dark:text-blue-300'
  },
  {
    name: 'Software & Development',
    slug: 'software',
    description: 'Programming languages, frameworks, and developer tools',
    icon: Code,
    articleCount: 134,
    color: 'bg-green-500/10 text-green-700 dark:text-green-300'
  },
  {
    name: 'Startups & Business',
    slug: 'startups',
    description: 'Startup news, funding rounds, and business insights',
    icon: Rocket,
    articleCount: 98,
    color: 'bg-orange-500/10 text-orange-700 dark:text-orange-300'
  },
  {
    name: 'Cybersecurity',
    slug: 'security',
    description: 'Security threats, privacy, and protection strategies',
    icon: Shield,
    articleCount: 87,
    color: 'bg-red-500/10 text-red-700 dark:text-red-300'
  },
  {
    name: 'Gaming',
    slug: 'gaming',
    description: 'Gaming industry news, reviews, and esports coverage',
    icon: Gamepad2,
    articleCount: 76,
    color: 'bg-pink-500/10 text-pink-700 dark:text-pink-300'
  },
  {
    name: 'Cloud Computing',
    slug: 'cloud',
    description: 'Cloud services, infrastructure, and enterprise solutions',
    icon: Cloud,
    articleCount: 65,
    color: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
  }
]

export function CategoryGrid() {
  return (
    <section className="py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight mb-2">
          Explore Categories
        </h2>
        <p className="text-muted-foreground">
          Discover news and insights across different technology sectors
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link key={category.slug} href={`/category/${category.slug}`}>
            <Card className="h-full hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg ${category.color}`}>
                    <category.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg mb-2 leading-tight">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {category.description}
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      {category.articleCount} articles
                    </Badge>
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
