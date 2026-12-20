import type { ReactNode } from 'react'

interface AlertProps {
  children: ReactNode
  action?: ReactNode
}

export function Alert({ children, action }: AlertProps) {
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-3 border border-danger bg-danger-tint px-4 py-3 text-sm text-danger"
    >
      <span>{children}</span>
      {action}
    </div>
  )
}
