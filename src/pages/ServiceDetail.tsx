import { Link, useParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import { NotFound } from './NotFound'
import { SEOHead } from '../components/SEOHead'
import { SectionHeader } from '../components/SectionHeader'
import { ServiceCard } from '../components/ServiceCard'
import { buttonVariants } from '../components/ui/button'
import { Container } from '../components/ui/container'
import { formatEgp } from '../lib/format'
import { priceBands } from '../data/pricing'
import { pillars, services } from '../data/index'
import { site } from '../data/site'
import { useLocale } from '../lib/locale'

const bandKeyByServiceId: Record<string, keyof typeof priceBands> = {
  'brand-strategy': 'branding',
  'creative-campaigns': 'creative',
  'graphic-design': 'graphicDesign',
  'video-production': 'video',
  'social-media': 'social',
  'influencer-marketing': 'influencer',
  seo: 'seo',
  sem: 'sem',
  'media-buying': 'mediaBuying',
  'paid-social': 'paidSocial',
  'performance-marketing': 'performance',
  'content-creation': 'content',
  pr: 'pr',
  'reputation-management': 'reputation',
  'market-research': 'marketResearch',
  crm: 'crm',
}

export function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { t, pick } = useLocale()

  const service = services.find((item) => item.slug === slug)
  if (!service) return <NotFound />

  const pillar = pillars.find((item) => item.id === service.pillarId)
  if (!pillar) return <NotFound />

  const related = services
    .filter((item) => item.pillarId === service.pillarId && item.id !== service.id)
    .slice(0, 3)

  const priceMatch = service.priceFrom.match(/[\d,]+/)
  const priceValue = priceMatch ? Number(priceMatch[0].replace(/,/g, '')) : Number.NaN
  const price = Number.isFinite(priceValue) && priceValue > 0 ? formatEgp(priceValue) : pick(service.priceFrom, service.priceFromEn)
  const band = bandKeyByServiceId[service.id] ? priceBands[bandKeyByServiceId[service.id]] : service.priceFrom

  const serviceJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: pick(service.title, service.titleEn),
    description: pick(service.definition, service.definitionEn),
    provider: { '@type': 'Organization', name: pick(site.name, site.nameEn) },
  }

  return (
    <>
      <SEOHead
        title={pick(service.title, service.titleEn)}
        description={pick(service.definition, service.definitionEn)}
        jsonLd={serviceJsonLd}
      />
      <section className="bg-ink py-16 text-sand sm:py-20">
        <Container>
          <nav aria-label={t('breadcrumbServices')} className="text-sm">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link to="/" className="font-medium text-sand/75 hover:text-terracotta">
                  {t('navHome')}
                </Link>
              </li>
              <li aria-hidden="true" className="text-sand/40">/</li>
              <li>
                <Link to="/services" className="font-medium text-sand/75 hover:text-terracotta">
                  {t('breadcrumbServices')}
                </Link>
              </li>
              <li aria-hidden="true" className="text-sand/40">/</li>
              <li className="font-semibold text-sand">{pick(service.title, service.titleEn)}</li>
            </ol>
          </nav>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            {pick(service.title, service.titleEn)}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-sand/80">{pick(service.definition, service.definitionEn)}</p>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded bg-sand/10 px-2 py-0.5 text-sand">
              {t('detailPillarLabel')}: {pick(pillar.title, pillar.titleEn)}
            </span>
            <span className="rounded bg-terracotta px-2 py-0.5 text-xs font-semibold text-white">
              {t('detailKpiLabel')}: {pick(service.kpi, service.kpiEn)}
            </span>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link to="/contact" className={buttonVariants({ variant: 'primary', size: 'lg' })}>
              {t('detailCtaTitle')}
            </Link>
            <span className="text-sm font-semibold text-sand">{price}</span>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <SectionHeader title={t('serviceDeliverablesLabel')} />
          <ul className="grid gap-3 md:grid-cols-2">
            {pick(service.deliverables, service.deliverablesEn).map((item) => (
              <li key={item} className="flex items-center gap-2 rounded bg-surface px-4 py-3 shadow-card">
                <Check size={16} className="shrink-0 text-success" aria-hidden="true" />
                <span className="text-sm text-ink/80">{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-lg border border-border bg-surface p-6">
            <h2 className="font-display text-xl font-bold text-ink">{t('detailKpiLabel')}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">{pick(service.kpi, service.kpiEn)}</p>
          </div>
          <div className="mt-8 rounded-lg border border-border bg-surface p-6">
            <h2 className="font-display text-xl font-bold text-ink">{t('detailPriceBandTitle')}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">{band}</p>
            <p className="mt-2 text-2xl font-bold text-terracotta">{price}</p>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="bg-surface py-14 sm:py-16">
          <Container>
            <SectionHeader title={t('detailRelatedTitle')} />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ServiceCard key={item.id} service={item} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="bg-ink py-16 text-sand sm:py-20">
        <Container className="text-center">
          <h2 className="font-display text-3xl font-bold leading-tight text-sand sm:text-4xl">
            {t('detailCtaTitle')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sand/75">{t('detailCtaBody')}</p>
          <div className="mt-8">
            <Link to="/contact" className={buttonVariants({ variant: 'primary', size: 'lg' })}>
              {t('btnContactUs')}
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
