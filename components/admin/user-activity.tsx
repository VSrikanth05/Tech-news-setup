import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

const userActivities = [
  {
    id: 1,
    user: {
      name: 'John Doe',
      email: 'john@example.com',
      avatar: '/placeholder.svg?height=32&width=32'
    },
    action: 'Published article',
    target: 'AI Revolution in 2024',
    time: '2 minutes ago',
    type: 'publish'
  },
  {
    id: 2,
    user: {
      name: 'Jane Smith',
      email: 'jane@example.com',
      avatar: '/placeholder.svg?height=32&width=32'
    },
    action: 'Left comment',
    target: 'React Best Practices',
    time: '15 minutes ago',
    type: 'comment'
  },
  {
    id: 3,
    user: {
      name: 'Bob Wilson',
      email: 'bob@example.com',
      avatar: '/placeholder.svg?height=32&width=32'
    },
    action: 'Registered',
    target: 'New user account',
    time: '1 hour ago',
    type: 'register'
  }
]

export function UserActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>User Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {userActivities.map((activity) => (
            <div key={activity.id} className="flex items-center space-x-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={activity.user.avatar || "/placeholder.svg"} alt={activity.user.name} />
                <AvatarFallback>
                  {activity.user.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <p className="text-sm">
                  <span className="font-medium">{activity.user.name}</span>{' '}
                  {activity.action.toLowerCase()}{' '}
                  <span className="font-medium">{activity.target}</span>
                </p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
              <Badge variant="outline" className="text-xs">
                {activity.type}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
