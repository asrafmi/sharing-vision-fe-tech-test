import type { ComponentProps } from 'react'
import { Button } from './Button'

interface IconButtonProps extends Omit<ComponentProps<typeof Button>, 'aria-label' | 'variant'> {
  label: string
  tone?: 'default' | 'danger'
}

// A Button that cannot be used without an accessible name.
export function IconButton({ label, tone = 'default', ...props }: IconButtonProps) {
  return (
    <Button
      variant={tone === 'danger' ? 'iconDanger' : 'icon'}
      aria-label={label}
      title={label}
      {...props}
    />
  )
}
