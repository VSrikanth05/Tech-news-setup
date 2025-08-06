import { Article, Category, Author, Tag } from '@/types'

// Mock data for categories
export const categories: Category[] = [
  {
    id: '1',
    name: 'Artificial Intelligence',
    slug: 'ai',
    description: 'Latest AI developments, machine learning breakthroughs, and neural network innovations',
    color: 'bg-purple-500/10 text-purple-700 dark:text-purple-300',
    articleCount: 245
  },
  {
    id: '2',
    name: 'Machine Learning',
    slug: 'ml',
    description: 'Machine learning algorithms, deep learning, and AI model development',
    color: 'bg-purple-600/10 text-purple-800 dark:text-purple-200',
    articleCount: 189
  },
  {
    id: '3',
    name: 'Gadgets & Hardware',
    slug: 'gadgets',
    description: 'Reviews and news about the latest tech gadgets, smartphones, and hardware innovations',
    color: 'bg-blue-500/10 text-blue-700 dark:text-blue-300',
    articleCount: 156
  },
  {
    id: '4',
    name: 'Software & Development',
    slug: 'software',
    description: 'Programming languages, frameworks, developer tools, and software engineering',
    color: 'bg-green-500/10 text-green-700 dark:text-green-300',
    articleCount: 134
  },
  {
    id: '5',
    name: 'Startups & Business',
    slug: 'startups',
    description: 'Startup news, funding rounds, business insights, and entrepreneurship',
    color: 'bg-orange-500/10 text-orange-700 dark:text-orange-300',
    articleCount: 98
  },
  {
    id: '6',
    name: 'Cybersecurity',
    slug: 'security',
    description: 'Security threats, privacy protection, and cybersecurity strategies',
    color: 'bg-red-500/10 text-red-700 dark:text-red-300',
    articleCount: 87
  },
  {
    id: '7',
    name: 'Gaming',
    slug: 'gaming',
    description: 'Gaming industry news, reviews, and esports coverage',
    color: 'bg-pink-500/10 text-pink-700 dark:text-pink-300',
    articleCount: 76
  },
  {
    id: '8',
    name: 'Cloud Computing',
    slug: 'cloud',
    description: 'Cloud services, infrastructure, and enterprise solutions',
    color: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
    articleCount: 65
  },
  {
    id: '9',
    name: 'Hardware Components',
    slug: 'hardware',
    description: 'Processors, graphics cards, and tech specifications',
    color: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-300',
    articleCount: 54
  },
  {
    id: '10',
    name: 'Mobile Technology',
    slug: 'mobile',
    description: 'Smartphones, apps, and mobile innovations',
    color: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
    articleCount: 43
  },
  {
    id: '11',
    name: 'Blockchain & Crypto',
    slug: 'blockchain',
    description: 'Cryptocurrency, blockchain technology, and Web3',
    color: 'bg-amber-500/10 text-amber-700 dark:text-amber-300',
    articleCount: 32
  },
  {
    id: '12',
    name: 'Internet of Things',
    slug: 'iot',
    description: 'Connected devices, smart homes, and IoT innovations',
    color: 'bg-teal-500/10 text-teal-700 dark:text-teal-300',
    articleCount: 21
  }
]

// Mock authors
const authors: Author[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    email: 'sarah@technews.com',
    bio: 'AI researcher and tech journalist with 10+ years of experience',
    avatar: '/placeholder.svg?height=40&width=40',
    articleCount: 23
  },
  {
    id: '2',
    name: 'Mike Johnson',
    email: 'mike@technews.com',
    bio: 'Hardware reviewer and gadget enthusiast',
    avatar: '/placeholder.svg?height=40&width=40',
    articleCount: 18
  }
]

// Mock tags
const tags: Tag[] = [
  { id: '1', name: 'Machine Learning', slug: 'machine-learning', articleCount: 45 },
  { id: '2', name: 'iPhone', slug: 'iphone', articleCount: 32 },
  { id: '3', name: 'Startup Funding', slug: 'startup-funding', articleCount: 28 }
]

// Add more comprehensive mock articles for different categories
const mockArticles: Article[] = [
  {
    id: '1',
    title: 'The Future of AI: How Machine Learning is Transforming Industries',
    content: 'Full article content here...',
    excerpt: 'Explore the latest developments in artificial intelligence and their impact on various sectors from healthcare to finance.',
    slug: 'future-of-ai-machine-learning-transforming-industries',
    category: categories[0], // AI
    author: authors[0],
    publishedAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    readTime: 5,
    views: 12500,
    likes: 234,
    bookmarks: 89,
    featured: true,
    trending: true,
    image: '/ai-technology.png',
    tags: [tags[0]],
    comments: []
  },
  {
    id: '2',
    title: 'Deep Learning Breakthrough: New Neural Network Architecture Achieves 99% Accuracy',
    content: 'Full article content here...',
    excerpt: 'Researchers unveil a revolutionary neural network design that surpasses previous benchmarks in image recognition.',
    slug: 'deep-learning-breakthrough-neural-network-99-accuracy',
    category: categories[1], // ML
    author: authors[0],
    publishedAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-14'),
    readTime: 7,
    views: 9800,
    likes: 187,
    bookmarks: 76,
    featured: true,
    trending: true,
    image: '/ai-technology.png',
    tags: [tags[0]],
    comments: []
  },
  {
    id: '3',
    title: 'Apple\'s Latest iPhone 15 Pro: A Comprehensive Review',
    content: 'Full article content here...',
    excerpt: 'Deep dive into Apple\'s newest flagship smartphone with detailed analysis of features, performance, and value.',
    slug: 'apple-iphone-15-pro-comprehensive-review',
    category: categories[2], // Gadgets
    author: authors[1],
    publishedAt: new Date('2024-01-13'),
    updatedAt: new Date('2024-01-13'),
    readTime: 8,
    views: 8900,
    likes: 156,
    bookmarks: 67,
    featured: false,
    trending: true,
    image: '/iphone-15-pro-review.png',
    tags: [tags[1]],
    comments: []
  },
  {
    id: '4',
    title: 'React 19 Released: What\'s New for Developers',
    content: 'Full article content here...',
    excerpt: 'Comprehensive overview of React 19 features, improvements, and migration guide for developers.',
    slug: 'react-19-released-whats-new-developers',
    category: categories[3], // Software
    author: authors[0],
    publishedAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
    readTime: 6,
    views: 7200,
    likes: 143,
    bookmarks: 89,
    featured: false,
    trending: false,
    image: '/react-development.png',
    tags: [{ id: '4', name: 'React', slug: 'react', articleCount: 25 }],
    comments: []
  },
  {
    id: '5',
    title: 'Startup Funding Reaches Record High in Q4 2023',
    content: 'Full article content here...',
    excerpt: 'Analysis of the latest funding trends and what they mean for the startup ecosystem in 2024.',
    slug: 'startup-funding-record-high-q4-2023',
    category: categories[4], // Startups
    author: authors[1],
    publishedAt: new Date('2024-01-11'),
    updatedAt: new Date('2024-01-11'),
    readTime: 5,
    views: 6800,
    likes: 98,
    bookmarks: 45,
    featured: false,
    trending: false,
    image: '/startup-funding-investment-business.png',
    tags: [tags[2]],
    comments: []
  },
  {
    id: '6',
    title: 'Major Security Vulnerability Discovered in Popular Web Framework',
    content: 'Full article content here...',
    excerpt: 'Critical security flaw affects millions of websites. Here\'s what developers need to know and do immediately.',
    slug: 'major-security-vulnerability-web-framework',
    category: categories[5], // Security
    author: authors[0],
    publishedAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    readTime: 4,
    views: 5900,
    likes: 87,
    bookmarks: 123,
    featured: true,
    trending: false,
    image: '/cybersecurity-vulnerability.png',
    tags: [{ id: '5', name: 'Security', slug: 'security', articleCount: 34 }],
    comments: []
  }
]

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(category => category.slug === slug)
}

export function getArticlesByCategory(
  categorySlug: string, 
  options: { page: number; sort: string; filter: string }
) {
  const category = getCategoryBySlug(categorySlug)
  if (!category) {
    return { articles: [], totalPages: 0, totalArticles: 0 }
  }

  // Filter articles by category
  let filteredArticles = mockArticles.filter(article => 
    article.category.slug === categorySlug
  )

  // Apply sorting
  switch (options.sort) {
    case 'popular':
      filteredArticles.sort((a, b) => b.views - a.views)
      break
    case 'featured':
      filteredArticles.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
      break
    default: // latest
      filteredArticles.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
  }

  // Apply time filter
  if (options.filter !== 'all') {
    const now = new Date()
    const filterDate = new Date()
    
    switch (options.filter) {
      case 'today':
        filterDate.setDate(now.getDate() - 1)
        break
      case 'week':
        filterDate.setDate(now.getDate() - 7)
        break
      case 'month':
        filterDate.setMonth(now.getMonth() - 1)
        break
    }
    
    filteredArticles = filteredArticles.filter(article => 
      article.publishedAt >= filterDate
    )
  }

  // Pagination
  const articlesPerPage = 12
  const totalArticles = filteredArticles.length
  const totalPages = Math.ceil(totalArticles / articlesPerPage)
  const startIndex = (options.page - 1) * articlesPerPage
  const articles = filteredArticles.slice(startIndex, startIndex + articlesPerPage)

  return { articles, totalPages, totalArticles }
}
