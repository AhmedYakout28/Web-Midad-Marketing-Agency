import { Link } from 'react-router-dom'
import type { CaseStudy } from '../data/caseStudies'
import { useLocale } from '../lib/locale'
import { AspectImage } from './AspectImage'
import { buttonVariants } from './ui/button'
import { Card } from './ui/card'

export interface CaseCardProps {
  caseStudy: CaseStudy
  /** Heading level for the card title; use `h2` when no section heading precedes the grid. */
  headingLevel?: 'h2' | 'h3'
}

export function CaseCard({ caseStudy, headingLevel = 'h3' }: CaseCardProps) {
  const { t, pick } = useLocale()
  const Heading = headingLevel

  return (
    <Card padding="sm" className="h-full">
      <AspectImage
        src={caseStudy.image}
        alt={pick(caseStudy.title, caseStudy.titleEn)}
        width={640}
        height={360}
        ratio="16 / 9"
        className="rounded"
      />
      <div className="flex flex-1 flex-col p-2">
        <p className="mb-1 text-xs font-semibold text-terracotta">
          {pick(caseStudy.sector, caseStudy.sectorEn)}
        </p>
        <Heading className="font-display mb-2 text-lg font-bold text-ink">
          {pick(caseStudy.title, caseStudy.titleEn)}
        </Heading>
        <p className="mb-4 text-sm text-ink/70">{pick(caseStudy.result, caseStudy.resultEn)}</p>
        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-ink">
            {caseStudy.metric} · {pick(caseStudy.metricLabel, caseStudy.metricLabelEn)}
          </span>
          <Link
            to={`/work/${caseStudy.slug}`}
            className={buttonVariants({ variant: 'ghost', size: 'sm' })}
          >
            {t('btnReadMore')}
          </Link>
        </div>
      </div>
    </Card>
  )
}
