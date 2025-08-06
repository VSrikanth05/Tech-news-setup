import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AlertTriangle, Check, X } from 'lucide-react'

const moderationQueue = [
  {
    id: 1,
    type: 'comment',
    content: 'This article is completely wrong about AI capabilities...',
    author: 'Anonymous User',
    reason: 'Reported as misinformation',
    time: '30 minutes ago'
  },
  {
    id: 2,
    type: 'article',
    content: 'Revolutionary Blockchain Technology That Will Change Everything',
    author: 'Crypto Enthusiast',
    reason: 'Spam detection',
    time: '2 hours ago'
  }
]

export function ContentModeration() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center">
          <AlertTriangle className="mr-2 h-5 w-5 text-orange-500" />
          Moderation Queue
        </CardTitle>
        <Badge variant="destructive">2 pending</Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {moderationQueue.map((item) => (
            <div key={item.id} className="p-3 border rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="outline">{item.type}</Badge>
                <span className="text-xs text-muted-foreground">{item.time}</span>
              </div>
              <p className="text-sm font-medium line-clamp-2">{item.content}</p>
              <div className="flex items-center justify-between">
                <div className="text-xs text-muted-foreground">
                  <p>By {item.author}</p>
                  <p>Reason: {item.reason}</p>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Check className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="destructive">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
