import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { BookOpen, Target, TrendingUp } from 'lucide-react'

export function ReadingProgress() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <BookOpen className="mr-2 h-5 w-5" />
          Reading Goals
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span>Weekly Goal</span>
            <span>7/10 articles</span>
          </div>
          <Progress value={70} className="h-2" />
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span>Monthly Goal</span>
            <span>23/40 articles</span>
          </div>
          <Progress value={57.5} className="h-2" />
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">7</div>
            <div className="text-xs text-muted-foreground">Day Streak</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">127</div>
            <div className="text-xs text-muted-foreground">Total Read</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
