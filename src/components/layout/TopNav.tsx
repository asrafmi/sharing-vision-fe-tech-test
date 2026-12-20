import { Link, NavLink } from 'react-router'

const menu = [
  { to: '/posts', label: 'All Posts' },
  { to: '/add-new', label: 'Add New' },
  { to: '/preview', label: 'Preview' },
]

export function TopNav() {
  return (
    <header className="border-b border-rule bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-10 gap-y-1 px-4 py-2 sm:px-8">
        <Link to="/posts" className="font-serif text-xl leading-7 font-bold">
          Article Dashboard
        </Link>

        <nav aria-label="Dashboard menu" className="flex gap-7">
          {menu.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex min-h-11 items-center border-b-2 transition-colors ${
                  isActive
                    ? 'border-accent font-semibold text-ink'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
