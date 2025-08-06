export interface Article {
  id: string
  title: string
  content: string
  excerpt: string
  slug: string
  category: Category
  author: Author
  publishedAt: Date
  updatedAt: Date
  readTime: number
  views: number
  likes: number
  bookmarks: number
  featured: boolean
  trending: boolean
  image?: string
  tags: Tag[]
  comments: Comment[]
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  color: string
  articleCount: number
}

export interface Author {
  id: string
  name: string
  email: string
  bio?: string
  avatar?: string
  social?: {
    twitter?: string
    linkedin?: string
    github?: string
  }
  articleCount: number
}

export interface Tag {
  id: string
  name: string
  slug: string
  articleCount: number
}

export interface Comment {
  id: string
  content: string
  author: User
  articleId: string
  parentId?: string
  replies?: Comment[]
  createdAt: Date
  updatedAt: Date
  likes: number
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  bio?: string
  preferences: UserPreferences
  bookmarks: string[]
  readingHistory: ReadingHistoryItem[]
  createdAt: Date
  updatedAt: Date
}

export interface UserPreferences {
  categories: string[]
  emailNotifications: boolean
  pushNotifications: boolean
  theme: 'light' | 'dark' | 'system'
  language: string
}

export interface ReadingHistoryItem {
  articleId: string
  readAt: Date
  timeSpent: number
  completed: boolean
}

export interface Newsletter {
  id: string
  email: string
  subscribed: boolean
  preferences: {
    frequency: 'daily' | 'weekly' | 'monthly'
    categories: string[]
  }
  subscribedAt: Date
}

export interface SearchResult {
  articles: Article[]
  total: number
  page: number
  limit: number
  query: string
  filters: SearchFilters
}

export interface SearchFilters {
  categories?: string[]
  authors?: string[]
  tags?: string[]
  dateRange?: {
    from: Date
    to: Date
  }
  sortBy?: 'relevance' | 'date' | 'popularity'
}
