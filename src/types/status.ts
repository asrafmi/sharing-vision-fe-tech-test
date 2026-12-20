import type { ArticleStatus } from './article'

export const STATUS_TABS: { status: ArticleStatus; label: string }[] = [
  { status: 'publish', label: 'Published' },
  { status: 'draft', label: 'Drafts' },
  { status: 'thrash', label: 'Trashed' },
]

export const isArticleStatus = (value: string | null): value is ArticleStatus =>
  STATUS_TABS.some((tab) => tab.status === value)

export const statusLabel = (status: ArticleStatus) =>
  STATUS_TABS.find((tab) => tab.status === status)?.label ?? status
