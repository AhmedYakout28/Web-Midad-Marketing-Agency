import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import type { Package } from '../data/packages'
import { useLocale } from '../lib/locale'
import { formatEgp } from '../lib/format'
import { buttonVariants, cn } from './ui/button'
import { Card } from './ui/card'

export interface PackageCardProps {
  pkg: Package
}

export function PackageCard({ pkg }: PackageCardProps) {
  const { t, pick } = useLocale()
  const features = pick(pkg.features, pkg.featuresEn)
  const price = Number(pkg.price.replace(/,/g, ''))

  return (
    <Card
      padding="lg"
      className={cn('h-full', pkg.popular && 'ring-2 ring-terracotta')}
    >
      {pkg.popular && (
        <span className="mb-2 inline-block self-start rounded bg-terracotta px-2 py-0.5 text-xs font-semibold text-white">
          {t('packagePopularBadge')}
        </span>
      )}
      <h3 className="font-display text-xl font-bold text-ink">{pick(pkg.name, pkg.nameEn)}</h3>
      <p className="mt-2 text-2xl font-bold text-terracotta">{formatEgp(price)}</p>
      <p className="mb-4 text-sm text-ink/60">{pick(pkg.priceLabel, pkg.priceLabelEn)}</p>

      <ul className="mb-6 flex-1 space-y-2 text-sm text-ink/80">
        {features.map((feature) => (
          <li key={feature} className="flex gap-2">
            <Check size={16} className="mt-0.5 shrink-0 text-success" aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        to="/contact"
        className={cn(
          buttonVariants({ variant: pkg.popular ? 'primary' : 'outline', size: 'md' }),
          'w-full'
        )}
      >
        {pick(pkg.cta, pkg.ctaEn)}
      </Link>
    </Card>
  )
}
