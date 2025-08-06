import { HeroSection } from '@/components/sections/hero-section'
import { FeaturedArticles } from '@/components/sections/featured-articles'
import { CategoryGrid } from '@/components/sections/category-grid'
import { TrendingNews } from '@/components/sections/trending-news'
import { NewsletterSignup } from '@/components/sections/newsletter-signup'

export default function HomePage() {
  return (
    <div className="space-y-12 pb-12">
      <HeroSection />
      <div className="container mx-auto px-4">
        <FeaturedArticles />
        <CategoryGrid />
        <TrendingNews />
        <NewsletterSignup />
      </div>
    </div>
  )
}
