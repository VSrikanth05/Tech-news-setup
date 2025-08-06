import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Activity, Server, Database, Wifi } from 'lucide-react'

const systemMetrics = [
  {
    name: 'Server Status',
    status: 'healthy',
    value: '99.9%',
    icon: Server
  },
  {
    name: 'Database',
    status: 'healthy',
    value: '98.5%',
    icon: Database
  },
  {
    name: 'API Response',
    status: 'warning',
    value: '245ms',
    icon: Wifi
  },
  {
    name: 'Memory Usage',
    status: 'healthy',
    value: '67%',
    icon: Activity
  }
]

export function SystemHealth() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>System Health</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {systemMetrics.map((metric) => (
            <div key={metric.name} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <metric.icon className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">{metric.name}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm">{metric.value}</span>
                <Badge 
                  variant={
                    metric.status === 'healthy' ? 'default' : 
                    metric.status === 'warning' ? 'secondary' : 'destructive'
                  }
                  className="text-xs"
                >
                  {metric.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 space-y-2">
          <div className="flex justify-between text-sm">
            <span>Overall Health</span>
            <span>92%</span>
          </div>
          <Progress value={92} className="h-2" />
        </div>
      </CardContent>
    </Card>
  )
}
