import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, Users, FileText, Clock } from 'lucide-react'

const stats = [
  {
    title: 'Total Articles',
    value: '2,547',
    change: '+12.5%',
    changeType: 'positive' as const,
    icon: FileText
  },
  {
    title: 'Active Categories',
    value: '12',
    change: '+2',
    changeType: 'positive' as const,
    icon: TrendingUp
  },
  {
    title: 'Contributing Authors',
    value: '156',
    change: '+8.2%',
    changeType: 'positive' as const,
    icon: Users
  },
  {
    title: 'Avg. Read Time',
    value: '4.2 min',
    change: '-0.3 min',
    changeType: 'neutral' as const,
    icon: Clock
  }
]

export function CategoryStats() {
  return (
    <section className="mb-12">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-2">
          Platform Statistics
        </h2>
        <p className="text-muted-foreground">
          Real-time insights into our content ecosystem
        </p>
      </div>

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
              <p className={`text-xs ${
                stat.changeType === 'positive' 
                  ? 'text-green-600' 
                  : stat.changeType === 'negative'
                  ? 'text-red-600'
                  : 'text-muted-foreground'
              }`}>
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
