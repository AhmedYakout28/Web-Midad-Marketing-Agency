import { useState } from 'react'
import { CaseCard } from '../components/CaseCard'
import { SEOHead } from '../components/SEOHead'
import { cn } from '../components/ui/button'
import { Container } from '../components/ui/container'
import { caseStudies } from '../data/caseStudies'
import { useLocale } from '../lib/locale'

export function WorkIndex() {
  const { t, pick } = useLocale()
  const [active, setActive] = useState<string>('all')

  const sectorOptions = Array.from(
    new Map(caseStudies.map((item) => [item.sector, item.sectorEn])).entries()
  )
  const filtered = active === 'all' ? caseStudies : caseStudies.filter((item) => item.sector === active)

  const chipClass = (isActive: boolean): string =>
    cn(
      'rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta',
      isActive ? 'border-terracotta bg-terracotta text-white' : 'border-border bg-surface text-ink hover:bg-ink/5'
    )

  return (
    <>
      <SEOHead title={t('seoWorkTitle')} description={t('seoWorkDescription')} />
      <section className="bg-ink py-16 text-sand sm:py-20">
        <Container>
          <p className="text-sm font-semibold text-terracotta">{t('breadcrumbWork')}</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            {t('sectionWork')}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-sand/75">{t('workIntroSubtitle')}</p>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <div role="group" aria-label={t('filterSectorsLabel')} className="mb-8 flex flex-wrap gap-2">
            <button type="button" aria-pressed={active === 'all'} onClick={() => setActive('all')} className={chipClass(active === 'all')}>
              {t('filterAll')}
            </button>
            {sectorOptions.map(([sector, sectorEn]) => (
              <button
                key={sector}
                type="button"
                aria-pressed={active === sector}
                onClick={() => setActive(sector)}
                className={chipClass(active === sector)}
              >
                {pick(sector, sectorEn)}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((study) => (
              <CaseCard key={study.id} caseStudy={study} headingLevel="h2" />
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
