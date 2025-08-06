import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Settings, Plus } from 'lucide-react'

const preferences = [
  { name: 'Artificial Intelligence', count: 45 },
  { name: 'Software Development', count: 32 },
  { name: 'Startups', count: 28 },
  { name: 'Gadgets', count: 19 }
]

export function CategoryPreferences() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center">
          <Settings className="mr-2 h-5 w-5" />
          Preferences
        </CardTitle>
        <Button variant="outline" size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Add
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {preferences.map((pref) => (
          <div key={pref.name} className="flex items-center justify-between">
            <span className="text-sm">{pref.name}</span>
            <Badge variant="secondary" className="text-xs">
              {pref.count}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
