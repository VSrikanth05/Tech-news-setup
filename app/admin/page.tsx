import { Metadata } from 'next'
import { AdminStats } from '@/components/admin/admin-stats'
import { RecentArticles } from '@/components/admin/recent-articles'
import { UserActivity } from '@/components/admin/user-activity'
import { ContentModeration } from '@/components/admin/content-moderation'
import { SystemHealth } from '@/components/admin/system-health'

export const metadata: Metadata = {
  title: 'Admin Dashboard - Tech News Hub',
  description: 'Administrative dashboard for managing content, users, and system health.',
}

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Manage your tech news platform and monitor system performance.
        </p>
      </div>

      <AdminStats />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <RecentArticles />
        <UserActivity />
        <ContentModeration />
        <SystemHealth />
      </div>
    </div>
  )
}
