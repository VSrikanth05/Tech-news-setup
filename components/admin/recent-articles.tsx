import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MoreHorizontal, Edit, Trash2 } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const recentArticles = [
  {
    id: 1,
    title: 'The Future of AI in Healthcare',
    author: 'Sarah Chen',
    status: 'published',
    views: 12500,
    publishedAt: '2 hours ago'
  },
  {
    id: 2,
    title: 'React 19 Features Deep Dive',
    author: 'Mike Johnson',
    status: 'draft',
    views: 0,
    publishedAt: 'Draft'
  },
  {
    id: 3,
    title: 'Startup Funding Trends 2024',
    author: 'Emily Rodriguez',
    status: 'published',
    views: 8900,
    publishedAt: '1 day ago'
  }
]

export function RecentArticles() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Articles</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentArticles.map((article) => (
            <div key={article.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="space-y-1">
                <h4 className="font-medium">{article.title}</h4>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <span>by {article.author}</span>
                  <span>•</span>
                  <span>{article.publishedAt}</span>
                  <span>•</span>
                  <span>{article.views} views</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant={article.status === 'published' ? 'default' : 'secondary'}>
                  {article.status}
                </Badge>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
