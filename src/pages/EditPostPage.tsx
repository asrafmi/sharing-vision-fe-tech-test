import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { articleApi } from '../api/articles'
import { ApiError } from '../api/http'
import { ArticleForm } from '../components/article/ArticleForm'
import { Alert } from '../components/ui/Alert'
import { PageHeader } from '../components/ui/PageHeader'
import awaitToError from '../lib/await-to-error'
import { useArticleStore } from '../stores/useArticleStore'
import type { Article } from '../types/article'
import { statusLabel } from '../types/status'

export function EditPostPage() {
  const { id } = useParams()
  const articleId = Number(id)

  if (!Number.isInteger(articleId) || articleId <= 0) return <ArticleNotFound />

  // The key gives each article its own fetch state.
  return <EditArticle key={articleId} articleId={articleId} />
}

type LoadState =
  | { kind: 'loading' }
  | { kind: 'loaded'; article: Article }
  | { kind: 'not-found' }
  | { kind: 'error'; message: string }

function EditArticle({ articleId }: { articleId: number }) {
  const navigate = useNavigate()
  const updateArticle = useArticleStore((state) => state.updateArticle)
  const [state, setState] = useState<LoadState>({ kind: 'loading' })

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      const [error, article] = await awaitToError(articleApi.get(articleId))
      if (cancelled) return
      if (!error) setState({ kind: 'loaded', article })
      else if (error instanceof ApiError && error.status === 404) setState({ kind: 'not-found' })
      else setState({ kind: 'error', message: error.message })
    }
    void load() // never rejects: awaitToError catches the request
    return () => {
      cancelled = true
    }
  }, [articleId])

  if (state.kind === 'not-found') return <ArticleNotFound />

  return (
    <section className="flex flex-col gap-6">
      <PageHeader
        title="Edit Article"
        description={
          state.kind === 'loaded' ? `Currently in ${statusLabel(state.article.status)}` : undefined
        }
      />
      {state.kind === 'loading' && <p className="text-ink-muted">Loading article…</p>}
      {state.kind === 'error' && <Alert>{state.message}</Alert>}
      {state.kind === 'loaded' && (
        <ArticleForm
          initialValues={{
            title: state.article.title,
            content: state.article.content,
            category: state.article.category,
          }}
          onSubmit={(input) => updateArticle(articleId, input)}
          onSaved={(input) => navigate(`/posts?status=${input.status}`)}
        />
      )}
    </section>
  )
}

function ArticleNotFound() {
  return (
    <section className="flex flex-col items-start gap-4">
      <PageHeader title="Article not found" description="It may have been deleted, or the link is wrong." />
      <Link to="/posts" className="font-semibold text-accent underline hover:text-accent-hover">
        Back to All Posts
      </Link>
    </section>
  )
}
