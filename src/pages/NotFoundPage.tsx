import { Link } from 'react-router'
import { buttonClass } from '../components/ui/styles'

export function NotFoundPage() {
  return (
    <section className="flex flex-col items-center gap-3 py-16 text-center">
      <h1 className="font-serif text-6xl font-bold text-accent">404</h1>
      <p className="text-ink-muted">Page not found.</p>
      <Link to="/posts" className={`${buttonClass('primary')} mt-4`}>
        Back to All Posts
      </Link>
    </section>
  )
}
