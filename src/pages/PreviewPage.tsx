import { useSearchParams } from 'react-router'
import { Chip } from '../components/ui/Chip'
import { PageHeader } from '../components/ui/PageHeader'
import { Pagination } from '../components/ui/Pagination'
import { useArticleStore } from '../stores/useArticleStore'

const PAGE_SIZE = 3

export function PreviewPage() {
  const [params, setParams] = useSearchParams()
  const articles = useArticleStore((state) => state.articles)
  const isLoading = useArticleStore((state) => state.isLoading)

  const published = articles.filter((article) => article.status === 'publish')
  const totalPages = Math.max(1, Math.ceil(published.length / PAGE_SIZE))
  const requested = Number(params.get('page'))
  const page = Number.isInteger(requested) ? Math.min(Math.max(requested, 1), totalPages) : 1
  const visible = published.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const goTo = (next: number) => {
    setParams(next === 1 ? {} : { page: String(next) })
    window.scrollTo({ top: 0 })
  }

  return (
    <section className="flex flex-col gap-6">
      <PageHeader
        title="Preview"
        description={`${published.length} published ${published.length === 1 ? 'article' : 'articles'}`}
      />

      <div className="border border-rule bg-surface px-5 sm:px-10">
        {visible.length === 0 ? (
          <p className="py-12 text-center text-ink-muted">
            {isLoading && articles.length === 0 ? 'Loading articles…' : 'No published articles yet.'}
          </p>
        ) : (
          visible.map((article) => (
            <article
              key={article.id}
              className="flex flex-col gap-3 border-b border-rule-soft py-8 last:border-b-0"
            >
              <div>
                <Chip>{article.category}</Chip>
              </div>
              <h2 className="font-serif text-[28px] leading-9 font-semibold">{article.title}</h2>
              <p className="max-w-[68ch] leading-7 whitespace-pre-line">{article.content}</p>
            </article>
          ))
        )}
      </div>

      <Pagination page={page} totalPages={totalPages} onChange={goTo} />
    </section>
  )
}
