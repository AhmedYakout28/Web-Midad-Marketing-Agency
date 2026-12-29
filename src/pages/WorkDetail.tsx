import { Link, useParams } from 'react-router-dom'
import { NotFound } from './NotFound'
import { AspectImage } from '../components/AspectImage'
import { SEOHead } from '../components/SEOHead'
import { buttonVariants } from '../components/ui/button'
import { Container } from '../components/ui/container'
import { caseStudies } from '../data/caseStudies'
import { useLocale } from '../lib/locale'

export function WorkDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { t, pick } = useLocale()

  const index = caseStudies.findIndex((item) => item.slug === slug)
  if (index === -1) return <NotFound />

  const study = caseStudies[index]
  const next = caseStudies[(index + 1) % caseStudies.length]

  return (
    <>
      <SEOHead
        title={pick(study.title, study.titleEn)}
        description={pick(study.challenge, study.challengeEn)}
      />
      <section className="bg-ink py-16 text-sand sm:py-20">
        <Container>
          <nav aria-label={t('breadcrumbWork')} className="text-sm">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link to="/" className="font-medium text-sand/75 hover:text-terracotta">
                  {t('navHome')}
                </Link>
              </li>
              <li aria-hidden="true" className="text-sand/40">/</li>
              <li>
                <Link to="/work" className="font-medium text-sand/75 hover:text-terracotta">
                  {t('breadcrumbWork')}
                </Link>
              </li>
              <li aria-hidden="true" className="text-sand/40">/</li>
              <li className="font-semibold text-sand">{pick(study.title, study.titleEn)}</li>
            </ol>
          </nav>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            {pick(study.title, study.titleEn)}
          </h1>
          <p className="mt-4 text-lg text-sand/75">
            {t('caseClientLabel')}: {pick(study.client, study.clientEn)} · {t('caseSectorLabel')}:{' '}
            {pick(study.sector, study.sectorEn)}
          </p>
          <p className="mt-6 font-display text-5xl font-extrabold text-terracotta">{study.metric}</p>
          <p className="mt-1 text-sm text-sand/80">{pick(study.metricLabel, study.metricLabelEn)}</p>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <AspectImage
            src={study.image}
            alt={pick(study.title, study.titleEn)}
            width={1280}
            height={720}
            ratio="16 / 9"
            className="rounded-lg"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <article className="rounded-lg border border-border bg-surface p-6">
              <h2 className="font-display text-xl font-bold text-ink">{t('workChallengeTitle')}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                {pick(study.challenge, study.challengeEn)}
              </p>
            </article>
            <article className="rounded-lg border border-border bg-surface p-6">
              <h2 className="font-display text-xl font-bold text-ink">{t('workSolutionTitle')}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                {pick(study.solution, study.solutionEn)}
              </p>
            </article>
            <article className="rounded-lg border border-border bg-surface p-6">
              <h2 className="font-display text-xl font-bold text-ink">{t('workResultTitle')}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                {pick(study.result, study.resultEn)}
              </p>
            </article>
          </div>

          <div className="mt-10 rounded-lg bg-ink p-8 text-center text-sand">
            <p className="text-sm font-semibold uppercase tracking-tight text-terracotta">{t('workMetricTitle')}</p>
            <p className="mt-2 font-display text-4xl font-extrabold">{study.metric}</p>
            <p className="mt-1 text-sm text-sand/75">{pick(study.metricLabel, study.metricLabelEn)}</p>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-14 sm:py-16">
        <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-terracotta">{t('workNextTitle')}</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink">
              {pick(next.title, next.titleEn)}
            </h2>
          </div>
          <Link to={`/work/${next.slug}`} className={buttonVariants({ variant: 'outline' })}>
            {t('btnReadMore')}
          </Link>
        </Container>
      </section>
    </>
  )
}
