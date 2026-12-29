import { Link } from 'react-router-dom'
import { SEOHead } from '../components/SEOHead'
import { SectionHeader } from '../components/SectionHeader'
import { buttonVariants } from '../components/ui/button'
import { Container } from '../components/ui/container'
import { pillars } from '../data/pillars'
import { services } from '../data/services'
import { useLocale } from '../lib/locale'

export function Services() {
  const { t, pick } = useLocale()

  return (
    <>
      <SEOHead title={t('seoServicesTitle')} description={t('seoServicesDescription')} />
      <section className="bg-ink py-16 text-sand sm:py-20">
        <Container>
          <p className="text-sm font-semibold text-terracotta">{t('breadcrumbServices')}</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            {t('sectionServices')}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-sand/75">{t('servicesIntroSubtitle')}</p>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <nav aria-label={t('detailPillarLabel')} className="mb-10 flex flex-wrap gap-2">
            {pillars.map((pillar) => (
              <a
                key={pillar.id}
                href={`#${pillar.id}`}
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                {pick(pillar.title, pillar.titleEn)}
              </a>
            ))}
          </nav>

          {pillars.map((pillar) => {
            const group = services.filter((service) => service.pillarId === pillar.id)
            return (
              <section key={pillar.id} id={pillar.id} className="mb-14 scroll-mt-24 last:mb-0">
                <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                  {pick(pillar.title, pillar.titleEn)}
                </h2>
                <p className="mb-6 mt-2 max-w-2xl text-ink/70">
                  {pick(pillar.description, pillar.descriptionEn)}
                </p>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {group.map((service) => (
                    <Link
                      key={service.id}
                      to={`/services/${service.slug}`}
                      className="flex h-full flex-col rounded-lg border border-border bg-surface p-6 transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                    >
                      <h3 className="font-display text-lg font-bold text-ink">
                        {pick(service.title, service.titleEn)}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
                        {pick(service.definition, service.definitionEn)}
                      </p>
                      <span className="mt-4 text-sm font-semibold text-terracotta">{t('btnDetails')}</span>
                    </Link>
                  ))}
                </div>
              </section>
            )
          })}
        </Container>
      </section>

      <section className="bg-surface py-14 sm:py-16">
        <Container className="text-center">
          <SectionHeader title={t('detailCtaTitle')} subtitle={t('detailCtaBody')} align="center" />
          <Link to="/contact" className={buttonVariants({ variant: 'primary', size: 'lg' })}>
            {t('btnContactUs')}
          </Link>
        </Container>
      </section>
    </>
  )
}
