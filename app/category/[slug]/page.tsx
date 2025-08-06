import { notFound } from 'next/navigation'
import { CategoryHeader } from '@/components/category/category-header'
import { ArticleGrid } from '@/components/category/article-grid'
import { CategorySidebar } from '@/components/category/category-sidebar'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationEllipsis,
  PaginationPrevious,
  PaginationNext
} from '@/components/ui/pagination'
import { getCategoryBySlug, getArticlesByCategory, categories } from '@/lib/data'

interface CategoryPageProps {
  params: {
    slug: string
  }
  searchParams: {
    page?: string
    sort?: string
    filter?: string
  }
}

// Generate static params for all known categories
export async function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }))
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const category = getCategoryBySlug(params.slug)
  
  if (!category) {
    return {
      title: 'Category Not Found - Tech News Hub',
      description: 'The requested category could not be found.'
    }
  }

  return {
    title: `${category.name} - Tech News Hub`,
    description: category.description,
    keywords: [category.name.toLowerCase(), 'tech news', 'technology', 'updates'],
    openGraph: {
      title: `${category.name} - Tech News Hub`,
      description: category.description,
      type: 'website',
    },
  }
}

export default function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const category = getCategoryBySlug(params.slug)
  
  if (!category) {
    notFound()
  }

  const page = parseInt(searchParams.page || '1')
  const sort = searchParams.sort || 'latest'
  const filter = searchParams.filter || 'all'
  
  const { articles, totalPages, totalArticles } = getArticlesByCategory(
    category.slug, 
    { page, sort, filter }
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <CategoryHeader category={category} totalArticles={totalArticles} />
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-8">
        <div className="lg:col-span-3">
          <ArticleGrid 
            articles={articles} 
            category={category}
            sort={sort}
            filter={filter}
          />
          
          {totalPages > 1 && (
            <div className="mt-12">
              <Pagination 
                currentPage={page}
                totalPages={totalPages}
                baseUrl={`/category/${category.slug}`}
              />
            </div>
          )}
        </div>
        
        <div className="lg:col-span-1">
          <CategorySidebar category={category} />
        </div>
      </div>
    </div>
  )
}
