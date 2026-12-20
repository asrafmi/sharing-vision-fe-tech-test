import { create } from 'zustand'
import { articleApi } from '../api/articles'
import awaitToError from '../lib/await-to-error'
import type { Article, ArticleInput } from '../types/article'

interface ArticleState {
  articles: Article[]
  isLoading: boolean
  error: string | null
  fetchArticles: () => Promise<void>
  createArticle: (input: ArticleInput) => Promise<void>
  updateArticle: (id: number, input: ArticleInput) => Promise<void>
  trashArticle: (article: Article) => Promise<void>
  restoreArticle: (article: Article) => Promise<void>
}

let latestFetch = 0

export const useArticleStore = create<ArticleState>()((set, get) => ({
  articles: [],
  isLoading: false,
  error: null,

  async fetchArticles() {
    const fetchId = ++latestFetch
    set({ isLoading: true, error: null })
    const [error, articles] = await awaitToError(articleApi.listAll())
    if (fetchId !== latestFetch) return
    if (error) {
      set({ error: error.message, isLoading: false })
      return
    }
    set({ articles, isLoading: false })
  },

  async createArticle(input) {
    const [error] = await awaitToError(articleApi.create(input))
    if (error) throw error

    await get().fetchArticles()
  },

  async updateArticle(id, input) {
    const [error] = await awaitToError(articleApi.update(id, input))
    if (error) throw error

    await get().fetchArticles()
  },

  trashArticle({ id, title, content, category }) {
    return get().updateArticle(id, { title, content, category, status: 'thrash' })
  },

  restoreArticle({ id, title, content, category }) {
    return get().updateArticle(id, { title, content, category, status: 'draft' })
  },
}))
