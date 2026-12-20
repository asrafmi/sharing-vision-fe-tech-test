interface ChipProps {
  children: string
}

export function Chip({ children }: ChipProps) {
  return (
    <span className="inline-block max-w-full truncate bg-tint px-2.5 py-0.5 text-[13px] leading-5 font-medium text-ink">
      {children}
    </span>
  )
}
