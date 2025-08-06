import { Metadata } from 'next'
import { CategoriesGrid } from '@/components/categories/categories-grid'
import { CategoriesHero } from '@/components/categories/categories-hero'
import { PopularCategories } from '@/components/categories/popular-categories'
import { CategoryStats } from '@/components/categories/category-stats'

export const metadata: Metadata = {
  title: 'All Categories - Tech News Hub',
  description: 'Explore all technology categories including AI, gadgets, software, startups, cybersecurity, gaming, and more.',
  keywords: ['tech categories', 'technology news', 'AI', 'gadgets', 'software', 'startups'],
}

export default function CategoriesPage() {
  return (
    <div className="min-h-screen">
      <CategoriesHero />
      <div className="container mx-auto px-4 py-12">
        <PopularCategories />
        <CategoryStats />
        <CategoriesGrid />
      </div>
    </div>
  )
}
