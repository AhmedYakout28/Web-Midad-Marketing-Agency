import type { HTMLAttributes } from 'react'
import { cn } from './ui/button'

export interface SectionHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: string
  subtitle?: string
  align?: 'start' | 'center' | 'end'
  withRule?: boolean
}

export function SectionHeader({
  title,
  subtitle,
  align = 'start',
  withRule = true,
  className,
  ...props
}: SectionHeaderProps) {
  const alignClass =
    align === 'center' ? 'text-center' : align === 'end' ? 'text-end' : 'text-start'

  return (
    <div className={cn('mb-12', alignClass, className)} {...props}>
      {withRule && (
        <span className="mb-4 block h-1 w-20 rounded bg-terracotta" aria-hidden="true" />
      )}
      <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">{title}</h2>
      {subtitle && (
        <p
          className={cn(
            'mt-3 text-lg text-ink/70',
            align === 'center' && 'mx-auto max-w-2xl'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
