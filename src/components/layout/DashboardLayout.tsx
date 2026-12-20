import { useEffect } from 'react'
import { Outlet } from 'react-router'
import { useArticleStore } from '../../stores/useArticleStore'
import { Alert } from '../ui/Alert'
import { Button } from '../ui/Button'
import { TopNav } from './TopNav'

export function DashboardLayout() {
  const error = useArticleStore((state) => state.error)
  const fetchArticles = useArticleStore((state) => state.fetchArticles)

  useEffect(() => {
    fetchArticles()
  }, [fetchArticles])

  return (
    <div className="min-h-screen">
      <TopNav />

      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-8">
        {error && (
          <Alert
            action={
              <Button variant="text" onClick={fetchArticles}>
                Retry
              </Button>
            }
          >
            {error}
          </Alert>
        )}
        <Outlet />
      </main>
    </div>
  )
}
