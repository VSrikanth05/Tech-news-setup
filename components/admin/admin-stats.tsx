import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, FileText, MessageSquare, TrendingUp } from 'lucide-react'

const stats = [
  {
    title: 'Total Users',
    value: '12,543',
    change: '+180',
    changeType: 'positive' as const,
    icon: Users
  },
  {
    title: 'Published Articles',
    value: '2,847',
    change: '+23',
    changeType: 'positive' as const,
    icon: FileText
  },
  {
    title: 'Comments',
    value: '8,921',
    change: '+156',
    changeType: 'positive' as const,
    icon: MessageSquare
  },
  {
    title: 'Monthly Views',
    value: '1.2M',
    change: '+12.5%',
    changeType: 'positive' as const,
    icon: TrendingUp
  }
]

export function AdminStats() {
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
              {stat.change} from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
