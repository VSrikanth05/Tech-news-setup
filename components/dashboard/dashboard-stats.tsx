import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BookOpen, Bookmark, Heart, TrendingUp } from 'lucide-react'

const stats = [
  {
    title: 'Articles Read',
    value: '127',
    change: '+12%',
    changeType: 'positive' as const,
    icon: BookOpen
  },
  {
    title: 'Bookmarks',
    value: '23',
    change: '+3',
    changeType: 'positive' as const,
    icon: Bookmark
  },
  {
    title: 'Liked Articles',
    value: '45',
    change: '+8',
    changeType: 'positive' as const,
    icon: Heart
  },
  {
    title: 'Reading Streak',
    value: '7 days',
    change: 'New record!',
    changeType: 'positive' as const,
    icon: TrendingUp
  }
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-green-600">
              {stat.change} from last week
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
