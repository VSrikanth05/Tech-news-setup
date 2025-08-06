import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react'
import Link from 'next/link'

interface PaginationProps {
  currentPage: number
  totalPages: number
  baseUrl: string
}

export function Pagination({ currentPage, totalPages, baseUrl }: PaginationProps) {
  const generatePageUrl = (page: number) => {
    return `${baseUrl}?page=${page}`
  }

  const renderPageNumbers = () => {
    const pages = []
    const showEllipsis = totalPages > 7

    if (!showEllipsis) {
      // Show all pages if 7 or fewer
      for (let i = 1; i <= totalPages; i++) {
        pages.push(
          <Button
            key={i}
            variant={currentPage === i ? 'default' : 'outline'}
            size="sm"
            asChild
          >
            <Link href={generatePageUrl(i)}>{i}</Link>
          </Button>
        )
      }
    } else {
      // Show ellipsis for more than 7 pages
      pages.push(
        <Button
          key={1}
          variant={currentPage === 1 ? 'default' : 'outline'}
          size="sm"
          asChild
        >
          <Link href={generatePageUrl(1)}>1</Link>
        </Button>
      )

      if (currentPage > 3) {
        pages.push(
          <Button key="ellipsis1" variant="ghost" size="sm" disabled>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        )
      }

      const start = Math.max(2, currentPage - 1)
      const end = Math.min(totalPages - 1, currentPage + 1)

      for (let i = start; i <= end; i++) {
        pages.push(
          <Button
            key={i}
            variant={currentPage === i ? 'default' : 'outline'}
            size="sm"
            asChild
          >
            <Link href={generatePageUrl(i)}>{i}</Link>
          </Button>
        )
      }

      if (currentPage < totalPages - 2) {
        pages.push(
          <Button key="ellipsis2" variant="ghost" size="sm" disabled>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        )
      }

      pages.push(
        <Button
          key={totalPages}
          variant={currentPage === totalPages ? 'default' : 'outline'}
          size="sm"
          asChild
        >
          <Link href={generatePageUrl(totalPages)}>{totalPages}</Link>
        </Button>
      )
    }

    return pages
  }

  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-center space-x-2">
      <Button
        variant="outline"
        size="sm"
        disabled={currentPage === 1}
        asChild={currentPage !== 1}
      >
        {currentPage === 1 ? (
          <>
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </>
        ) : (
          <Link href={generatePageUrl(currentPage - 1)}>
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </Link>
        )}
      </Button>

      {renderPageNumbers()}

      <Button
        variant="outline"
        size="sm"
        disabled={currentPage === totalPages}
        asChild={currentPage !== totalPages}
      >
        {currentPage === totalPages ? (
          <>
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </>
        ) : (
          <Link href={generatePageUrl(currentPage + 1)}>
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </Link>
        )}
      </Button>
    </div>
  )
}
