import { Pencil, Plus, RotateCcw, Trash2 } from 'lucide-react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Alert } from '../components/ui/Alert'
import { Button } from '../components/ui/Button'
import { Chip } from '../components/ui/Chip'
import { IconButton } from '../components/ui/IconButton'
import { PageHeader } from '../components/ui/PageHeader'
import { buttonClass } from '../components/ui/styles'
import awaitToError from '../lib/await-to-error'
import { useArticleStore } from '../stores/useArticleStore'
import type { Article, ArticleStatus } from '../types/article'
import { isArticleStatus, STATUS_TABS } from '../types/status'

const headCell =
  'border-b border-rule bg-tint px-4 py-3.5 text-[13px] leading-4 font-semibold tracking-[0.06em] uppercase'

export function AllPostsPage() {
  const [params, setParams] = useSearchParams()
  const statusParam = params.get('status')
  const status: ArticleStatus = isArticleStatus(statusParam) ? statusParam : 'publish'

  const articles = useArticleStore((state) => state.articles)
  const isLoading = useArticleStore((state) => state.isLoading)
  const trashArticle = useArticleStore((state) => state.trashArticle)
  const restoreArticle = useArticleStore((state) => state.restoreArticle)

  const [actionError, setActionError] = useState<string | null>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const rows = articles.filter((article) => article.status === status)
  const countOf = (tabStatus: ArticleStatus) =>
    articles.filter((article) => article.status === tabStatus).length

  const selectTab = (next: ArticleStatus) => {
    setActionError(null)
    setParams({ status: next }, { replace: true })
  }

  // Arrow keys move between tabs, as the ARIA tabs pattern expects.
  const handleTabKey = (event: KeyboardEvent, index: number) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    event.preventDefault()
    const next = (index + step + STATUS_TABS.length) % STATUS_TABS.length
    selectTab(STATUS_TABS[next].status)
    tabRefs.current[next]?.focus()
  }

  const runAction = async (article: Article, action: (article: Article) => Promise<void>) => {
    setActionError(null)
    const [error] = await awaitToError(action(article))
    if (error) setActionError(error.message)
  }

  return (
    <section className="flex flex-col gap-6">
      <PageHeader
        title="All Posts"
        actions={
          <Link to="/add-new" className={buttonClass('primary')}>
            <Plus className="size-4" aria-hidden />
            Add New
          </Link>
        }
      />

      <div role="tablist" aria-label="Article status" className="flex gap-7 border-b border-rule-soft">
        {STATUS_TABS.map((tab, index) => {
          const selected = tab.status === status
          return (
            <Button
              key={tab.status}
              variant={selected ? 'tabActive' : 'tab'}
              ref={(element) => {
                tabRefs.current[index] = element
              }}
              role="tab"
              id={`tab-${tab.status}`}
              aria-selected={selected}
              aria-controls="posts-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => selectTab(tab.status)}
              onKeyDown={(event) => handleTabKey(event, index)}
            >
              {tab.label}
              <span className="text-[13px] font-medium text-ink-muted">{countOf(tab.status)}</span>
            </Button>
          )
        })}
      </div>

      {actionError && <Alert>{actionError}</Alert>}

      <div
        id="posts-panel"
        role="tabpanel"
        aria-labelledby={`tab-${status}`}
        className="overflow-x-auto border border-rule bg-surface"
      >
        <table className="w-full border-separate border-spacing-0 text-left">
          <thead>
            <tr>
              <th scope="col" className={headCell}>
                Title
              </th>
              <th scope="col" className={`${headCell} hidden w-[24%] sm:table-cell`}>
                Category
              </th>
              <th scope="col" className={`${headCell} w-32 text-right`}>
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-12 text-center text-ink-muted">
                  {isLoading && articles.length === 0 ? 'Loading articles…' : 'No articles here yet.'}
                </td>
              </tr>
            ) : (
              rows.map((article) => (
                <tr key={article.id} className="hover:bg-paper/60 [&:last-child>td]:border-b-0">
                  <td className="border-b border-rule-soft px-4 py-2.5">
                    <span className="line-clamp-2 font-medium">{article.title}</span>
                    {/* On small screens the category sits under the title, so the actions stay in view. */}
                    <span className="mt-1.5 block sm:hidden">
                      <Chip>{article.category}</Chip>
                    </span>
                  </td>
                  <td className="hidden border-b border-rule-soft px-4 py-2.5 sm:table-cell">
                    <Chip>{article.category}</Chip>
                  </td>
                  <td className="border-b border-rule-soft px-4 py-2.5">
                    <div className="flex justify-end gap-2">
                      <Link
                        to={`/posts/${article.id}/edit`}
                        aria-label={`Edit ${article.title}`}
                        title="Edit"
                        className={buttonClass('icon')}
                      >
                        <Pencil className="size-[18px]" aria-hidden />
                      </Link>
                      {article.status === 'thrash' ? (
                        <IconButton
                          label={`Restore ${article.title} to Drafts`}
                          onClick={() => runAction(article, restoreArticle)}
                        >
                          <RotateCcw className="size-[18px]" aria-hidden />
                        </IconButton>
                      ) : (
                        <IconButton
                          label={`Move ${article.title} to Trashed`}
                          tone="danger"
                          onClick={() => runAction(article, trashArticle)}
                        >
                          <Trash2 className="size-[18px]" aria-hidden />
                        </IconButton>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
