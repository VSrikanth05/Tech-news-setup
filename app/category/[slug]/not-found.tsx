import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Search, ArrowLeft, Home } from 'lucide-react'
import { categories } from '@/lib/data'

export default function CategoryNotFound() {
  const popularCategories = categories.slice(0, 6)

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        {/* Error Message */}
        <div className="space-y-4">
          <div className="text-6xl">🔍</div>
          <h1 className="text-4xl font-bold tracking-tight">
            Category Not Found
          </h1>
          <p className="text-xl text-muted-foreground">
            The category you're looking for doesn't exist or may have been moved.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/categories">
              <Search className="mr-2 h-4 w-4" />
              Browse All Categories
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>

        {/* Popular Categories */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle className="flex items-center justify-center">
              <Search className="mr-2 h-5 w-5" />
              Popular Categories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {popularCategories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}`}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors"
                >
                  <div>
                    <div className="font-medium">{category.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {category.articleCount} articles
                    </div>
                  </div>
                  <Badge variant="secondary">
                    View
                  </Badge>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Help Text */}
        <div className="text-sm text-muted-foreground">
          <p>
            Looking for something specific? Try our{' '}
            <Link href="/search" className="text-primary hover:underline">
              search feature
            </Link>{' '}
            or browse our{' '}
            <Link href="/categories" className="text-primary hover:underline">
              complete category list
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
