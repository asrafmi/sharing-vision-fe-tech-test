import { Button } from './Button'
import { pageItemClass } from './styles'

interface PaginationProps {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

type PageItem = number | 'gap'

// Up to 7 slots: first, last, the current page with its neighbours, and gaps between.
function pageItems(page: number, totalPages: number): PageItem[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1)

  const start = Math.max(2, page - 1)
  const end = Math.min(totalPages - 1, page + 1)
  const items: PageItem[] = [1]
  if (start > 2) items.push('gap')
  for (let p = start; p <= end; p++) items.push(p)
  if (end < totalPages - 1) items.push('gap')
  items.push(totalPages)
  return items
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null

  return (
    <nav aria-label="Pagination" className="flex flex-wrap justify-center gap-2">
      <Button variant="page" disabled={page === 1} onClick={() => onChange(page - 1)}>
        Prev
      </Button>

      {pageItems(page, totalPages).map((item, index) =>
        item === 'gap' ? (
          <span key={`gap-${index}`} className={`${pageItemClass} border-transparent text-ink-muted`}>
            …
          </span>
        ) : (
          <Button
            key={item}
            variant={item === page ? 'pageActive' : 'page'}
            aria-label={`Page ${item}`}
            aria-current={item === page ? 'page' : undefined}
            onClick={() => onChange(item)}
          >
            {item}
          </Button>
        ),
      )}

      <Button variant="page" disabled={page === totalPages} onClick={() => onChange(page + 1)}>
        Next
      </Button>
    </nav>
  )
}
