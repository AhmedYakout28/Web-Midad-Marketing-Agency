import { Star } from 'lucide-react'
import type { Testimonial } from '../data/testimonials'
import { useLocale } from '../lib/locale'
import { Card } from './ui/card'

export interface TestimonialCardProps {
  testimonial: Testimonial
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const { t, pick } = useLocale()
  const stars = Array.from({ length: testimonial.rating }, (_, index) => index)

  return (
    <Card padding="lg" className="h-full">
      <div className="mb-3 flex items-center gap-1" role="img" aria-label={t('testimonialRating')}>
        {stars.map((star) => (
          <Star
            key={star}
            size={16}
            className="text-terracotta"
            fill="currentColor"
            aria-hidden="true"
          />
        ))}
      </div>
      <blockquote className="mb-4 flex-1 text-ink/80">
        “{pick(testimonial.quote, testimonial.quoteEn)}”
      </blockquote>
      <footer>
        <p className="font-semibold text-ink">{pick(testimonial.name, testimonial.nameEn)}</p>
        <p className="text-sm text-ink/60">
          {pick(testimonial.role, testimonial.roleEn)} —{' '}
          {pick(testimonial.company, testimonial.companyEn)}
        </p>
        {testimonial.sample && (
          <span className="mt-2 inline-block rounded bg-sand px-2 py-0.5 text-xs text-ink/70">
            {t('testimonialSample')}
          </span>
        )}
      </footer>
    </Card>
  )
}
