import type { HTMLAttributes } from 'react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'outline'
  padding?: 'sm' | 'md' | 'lg'
}

const cardVariants: Record<'default' | 'outline', string> = {
  default: 'bg-surface shadow-card',
  outline: 'border border-border bg-surface',
}

const cardPaddings: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

export function Card({
  variant = 'default',
  padding = 'md',
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'relative flex flex-col overflow-hidden rounded-lg transition-shadow hover:shadow-lg',
        cardVariants[variant],
        cardPaddings[padding],
        className
      )}
      {...props}
    />
  )
}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  withRule?: boolean
}

export function CardHeader({ withRule = false, className, ...props }: CardHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-2',
        withRule && 'border-b border-terracotta/40 pb-3',
        className
      )}
      {...props}
    />
  )
}

export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}

export function CardContent({ className, ...props }: CardContentProps) {
  return <div className={cn('flex-1', className)} {...props} />
}

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}

export function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div
      className={cn('flex items-center justify-end gap-2 border-t border-border pt-4', className)}
      {...props}
    />
  )
}
