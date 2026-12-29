import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from './ui/button'

export interface RevealProps {
  children: ReactNode
  className?: string
  /** Stagger delay in seconds (ignored when reduced motion is requested). */
  delay?: number
}

/**
 * Small shared scroll-reveal wrapper.
 * Animates transform + opacity only (no layout shift, no scroll-jacking) and
 * falls back to a plain wrapper when the user prefers reduced motion.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
