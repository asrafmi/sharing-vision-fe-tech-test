import awaitToError from '../lib/await-to-error'
import type { Article, ArticleInput } from '../types/article'
import { http } from './http'

const BATCH_SIZE = 100

const list = async (limit: number, offset: number) => {
  const [error, response] = await awaitToError(http.get<Article[]>(`/article/${limit}/${offset}`))
  if (error) throw error
  return response.data
}

export const articleApi = {
  list,

  // The list endpoint has no status filter and returns no total,
  // so tabs and pagination need every article on the fe.
  async listAll() {
    const articles: Article[] = []
    let batchSize: number
    do {
      const [error, batch] = await awaitToError(list(BATCH_SIZE, articles.length))
      if (error) throw error
      articles.push(...batch)
      batchSize = batch.length
    } while (batchSize === BATCH_SIZE)
    return articles
  },

  async get(id: number) {
    const [error, response] = await awaitToError(http.get<Article>(`/article/${id}`))
    if (error) throw error
    return response.data
  },

  create: (input: ArticleInput) => http.post('/article/', input),

  update: (id: number, input: ArticleInput) => http.put(`/article/${id}`, input),
}
