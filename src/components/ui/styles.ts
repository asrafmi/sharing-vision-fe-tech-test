// Every button look lives here. <Button> uses it, and so does a <Link> that looks like a button.

const boxed =
  'inline-flex min-h-11 items-center justify-center gap-2 border px-5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45'

const square =
  'inline-flex size-11 shrink-0 items-center justify-center border border-rule bg-surface transition-colors hover:bg-tint disabled:cursor-not-allowed disabled:opacity-45'

const tab = '-mb-px flex min-h-11 items-center gap-1.5 border-b-2 transition-colors'

// Also used by the "…" gap in the pagination, which is not a button.
export const pageItemClass =
  'inline-flex min-h-11 min-w-11 items-center justify-center border px-3 text-sm font-medium transition-colors'

const variants = {
  primary: `${boxed} border-accent bg-accent text-white hover:border-accent-hover hover:bg-accent-hover`,
  secondary: `${boxed} border-rule bg-surface text-ink hover:bg-tint`,
  icon: `${square} text-ink`,
  iconDanger: `${square} text-danger`,
  tab: `${tab} border-transparent font-medium text-ink-muted hover:text-ink`,
  tabActive: `${tab} border-accent font-semibold text-ink`,
  page: `${pageItemClass} border-rule bg-surface hover:bg-tint disabled:cursor-not-allowed disabled:text-ink-muted disabled:hover:bg-surface`,
  pageActive: `${pageItemClass} border-accent bg-accent font-semibold text-white`,
  text: 'font-semibold underline',
}

export type ButtonVariant = keyof typeof variants

export const buttonClass = (variant: ButtonVariant = 'secondary') => variants[variant]
