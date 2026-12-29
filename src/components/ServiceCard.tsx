import { Link } from 'react-router-dom'
import type { Service } from '../data/services'
import { useLocale } from '../lib/locale'
import { buttonVariants } from './ui/button'
import { Card } from './ui/card'

export interface ServiceCardProps {
  service: Service
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { t, pick } = useLocale()
  const deliverables = pick(service.deliverables, service.deliverablesEn).slice(0, 4)

  return (
    <Card padding="lg" className="h-full">
      <h3 className="font-display mb-2 text-lg font-bold text-ink">
        {pick(service.title, service.titleEn)}
      </h3>
      <p className="mb-4 text-sm text-ink/70">{pick(service.definition, service.definitionEn)}</p>

      <p className="mb-2 text-xs font-semibold text-text-muted">{t('serviceDeliverablesLabel')}</p>
      <ul className="mb-4 flex flex-wrap gap-2">
        {deliverables.map((item) => (
          <li key={item} className="rounded bg-sand px-2 py-1 text-xs text-ink">
            {item}
          </li>
        ))}
      </ul>

      <p className="mb-4 text-sm font-semibold text-terracotta">
        {pick(service.priceFrom, service.priceFromEn)}
      </p>

      <div className="mt-auto">
        <Link
          to={`/services/${service.slug}`}
          className={buttonVariants({ variant: 'outline', size: 'sm' })}
        >
          {t('btnDetails')}
        </Link>
      </div>
    </Card>
  )
}
