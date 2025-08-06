import { Metadata } from 'next'
import { DashboardStats } from '@/components/dashboard/dashboard-stats'
import { RecentActivity } from '@/components/dashboard/recent-activity'
import { BookmarkedArticles } from '@/components/dashboard/bookmarked-articles'
import { ReadingProgress } from '@/components/dashboard/reading-progress'
import { PersonalizedFeed } from '@/components/dashboard/personalized-feed'
import { CategoryPreferences } from '@/components/dashboard/category-preferences'

export const metadata: Metadata = {
  title: 'Dashboard - Tech News Hub',
  description: 'Your personalized tech news dashboard with bookmarks, reading history, and recommendations.',
}

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's your personalized tech news overview.
        </p>
      </div>

      <DashboardStats />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <PersonalizedFeed />
          <RecentActivity />
        </div>
        
        <div className="space-y-8">
          <ReadingProgress />
          <BookmarkedArticles />
          <CategoryPreferences />
        </div>
      </div>
    </div>
  )
}
