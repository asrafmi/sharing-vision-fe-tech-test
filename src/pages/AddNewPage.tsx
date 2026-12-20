import { useNavigate } from 'react-router'
import { ArticleForm } from '../components/article/ArticleForm'
import { PageHeader } from '../components/ui/PageHeader'
import { useArticleStore } from '../stores/useArticleStore'

export function AddNewPage() {
  const navigate = useNavigate()
  const createArticle = useArticleStore((state) => state.createArticle)

  return (
    <section className="flex flex-col gap-6">
      <PageHeader title="Add New" description="Write an article, then publish it or keep it as a draft." />
      <ArticleForm
        onSubmit={createArticle}
        onSaved={(input) => navigate(`/posts?status=${input.status}`)}
      />
    </section>
  )
}
