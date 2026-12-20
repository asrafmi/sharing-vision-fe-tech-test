// Mirrors internal/article/model.go in the backend. "thrash" is the API's spelling.
export type ArticleStatus = 'publish' | 'draft' | 'thrash'

export interface Article {
  id: number
  title: string
  content: string
  category: string
  status: ArticleStatus
}

export type ArticleInput = Omit<Article, 'id'>

export type ArticleFieldErrors = Partial<Record<keyof ArticleInput, string>>
