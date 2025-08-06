import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Clock, Heart, Bookmark, MessageSquare } from 'lucide-react'

const activities = [
  {
    id: 1,
    type: 'liked',
    article: 'The Future of AI in Healthcare',
    time: '2 hours ago',
    icon: Heart,
    color: 'text-red-500'
  },
  {
    id: 2,
    type: 'bookmarked',
    article: 'React 19 Features You Need to Know',
    time: '4 hours ago',
    icon: Bookmark,
    color: 'text-blue-500'
  },
  {
    id: 3,
    type: 'commented',
    article: 'Startup Funding Trends in 2024',
    time: '1 day ago',
    icon: MessageSquare,
    color: 'text-green-500'
  }
]

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center space-x-3">
            <div className={`p-2 rounded-full bg-muted ${activity.color}`}>
              <activity.icon className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <p className="text-sm">
                You <span className="font-medium">{activity.type}</span>{' '}
                <span className="font-medium">{activity.article}</span>
              </p>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
