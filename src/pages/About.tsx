import { Link } from 'react-router-dom'
import { PillarCard } from '../components/PillarCard'
import { SEOHead } from '../components/SEOHead'
import { SectionHeader } from '../components/SectionHeader'
import { TeamMemberCard } from '../components/TeamMemberCard'
import { buttonVariants, cn } from '../components/ui/button'
import { Container } from '../components/ui/container'
import { pillars } from '../data/pillars'
import { site } from '../data/site'
import { teamMembers } from '../data/team'
import { useLocale } from '../lib/locale'
import type { UiStrings } from '../data/ui'

const valueKeys: Array<{ title: keyof UiStrings; body: keyof UiStrings }> = [
  { title: 'aboutValue1Title', body: 'aboutValue1Body' },
  { title: 'aboutValue2Title', body: 'aboutValue2Body' },
  { title: 'aboutValue3Title', body: 'aboutValue3Body' },
  { title: 'aboutValue4Title', body: 'aboutValue4Body' },
]

export function About() {
  const { t, pick } = useLocale()

  return (
    <>
      <SEOHead title={t('seoAboutTitle')} description={t('seoAboutDescription')} />
      <section className="bg-ink py-16 text-sand sm:py-20">
        <Container>
          <p className="text-sm font-semibold text-terracotta">{t('breadcrumbAbout')}</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            {t('sectionAbout')}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-sand/75">{pick(site.tagline, site.taglineEn)}</p>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container className="max-w-3xl">
          <SectionHeader title={t('aboutStoryTitle')} />
          <p className="leading-relaxed text-ink/70">{pick(site.tagline, site.taglineEn)}</p>
          <p className="mt-4 leading-relaxed text-ink/70">
            {t('aboutReachBody')}
          </p>
          <address className="mt-6 space-y-1 text-sm not-italic text-ink/70">
            <p>
              <a href={`mailto:${site.email}`} className="hover:text-terracotta">
                {site.email}
              </a>
            </p>
            <p>
              <a href={`tel:${site.phone}`} className="hover:text-terracotta">
                {site.phone}
              </a>
            </p>
            <p>{pick(site.hours, site.hoursEn)}</p>
          </address>
        </Container>
      </section>

      <section className="bg-surface py-14 sm:py-16">
        <Container>
          <SectionHeader title={t('aboutValuesTitle')} />
          <div className="grid gap-6 sm:grid-cols-2">
            {valueKeys.map((value) => (
              <div key={value.title} className="rounded-lg border border-border bg-surface p-6">
                <h3 className="font-display text-lg font-bold text-ink">{t(value.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{t(value.body)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <SectionHeader title={t('homePillarsTitle')} subtitle={t('homePillarsSubtitle')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <PillarCard key={pillar.id} pillar={pillar} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-14 sm:py-16">
        <Container>
          <SectionHeader title={t('aboutTeamTitle')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">{t('aboutReachTitle')}</h2>
            <p className="mt-2 max-w-xl text-ink/70">{t('aboutReachBody')}</p>
          </div>
          <Link to="/branches" className={buttonVariants({ variant: 'outline' })}>
            {t('sectionBranches')}
          </Link>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-ink py-16 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 text-sand/20"
          style={{
            backgroundImage:
              'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
          aria-hidden="true"
        />
        <Container className="relative text-center">
          <h2 className="font-display text-3xl font-bold leading-tight text-sand sm:text-4xl">
            {t('homeCtaTitle')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sand/75">{t('homeCtaBody')}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/contact" className={buttonVariants({ variant: 'primary', size: 'lg' })}>
              {t('heroPrimaryCta')}
            </Link>
            <Link
              to="/services"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'border-sand/40 text-sand hover:bg-sand/10'
              )}
            >
              {t('navServices')}
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
