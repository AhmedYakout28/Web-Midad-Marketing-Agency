import { Link } from 'react-router-dom'
import { BranchCard } from '../components/BranchCard'
import { CaseCard } from '../components/CaseCard'
import { FaqAccordion } from '../components/FaqAccordion'
import { Hero } from '../components/Hero'
import { PackageCard } from '../components/PackageCard'
import { PillarCard } from '../components/PillarCard'
import { Reveal } from '../components/Reveal'
import { SEOHead } from '../components/SEOHead'
import { SectionHeader } from '../components/SectionHeader'
import { ServiceCard } from '../components/ServiceCard'
import { TestimonialCard } from '../components/TestimonialCard'
import { buttonVariants, cn } from '../components/ui/button'
import { Container } from '../components/ui/container'
import { branches } from '../data/branches'
import { caseStudies } from '../data/caseStudies'
import { faqs } from '../data/faqs'
import { packages } from '../data/packages'
import { pillars } from '../data/pillars'
import { services } from '../data/services'
import { testimonials } from '../data/testimonials'
import { useLocale } from '../lib/locale'

export function Home() {
  const { t } = useLocale()

  const showcaseServices = services.slice(0, 6)
  const featuredCases = caseStudies.filter((item) => item.featured).slice(0, 3)
  const egyptBranches = branches.filter((branch) => !branch.gcc)
  const gccBranches = branches.filter((branch) => branch.gcc)

  return (
    <>
      <SEOHead title={t('seoHomeTitle')} description={t('seoHomeDescription')} />
      <Hero secondaryHref="/services" />

      <section className="py-16 sm:py-20">
        <Reveal>
          <Container>
            <SectionHeader title={t('homePillarsTitle')} subtitle={t('homePillarsSubtitle')} align="center" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {pillars.map((pillar) => (
                <PillarCard key={pillar.id} pillar={pillar} />
              ))}
            </div>
          </Container>
        </Reveal>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Reveal>
          <Container>
            <SectionHeader title={t('sectionServices')} subtitle={t('homeServicesSubtitle')} />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {showcaseServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link to="/services" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
                {t('btnAllServices')}
              </Link>
            </div>
          </Container>
        </Reveal>
      </section>

      <section className="py-16 sm:py-20">
        <Reveal>
          <Container>
            <SectionHeader title={t('sectionWork')} subtitle={t('homeWorkSubtitle')} />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredCases.map((study) => (
                <CaseCard key={study.id} caseStudy={study} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link to="/work" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
                {t('btnAllWork')}
              </Link>
            </div>
          </Container>
        </Reveal>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Reveal>
          <Container>
            <SectionHeader title={t('sectionBranches')} />
            <h3 className="mb-5 font-display text-xl font-bold text-ink">{t('homeBranchesEgypt')}</h3>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {egyptBranches.map((branch) => (
                <div key={branch.id} className={cn('rounded-lg', branch.primary && 'ring-2 ring-terracotta')}>
                  <BranchCard branch={branch} />
                </div>
              ))}
            </div>
            <h3 className="mb-5 mt-12 font-display text-xl font-bold text-ink">{t('homeBranchesGcc')}</h3>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {gccBranches.map((branch) => (
                <BranchCard key={branch.id} branch={branch} />
              ))}
            </div>
          </Container>
        </Reveal>
      </section>

      <section className="py-16 sm:py-20">
        <Reveal>
          <Container>
            <SectionHeader title={t('homePackagesTitle')} subtitle={t('homePackagesSubtitle')} align="center" />
            <div className="grid gap-6 md:grid-cols-3">
              {packages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </Container>
        </Reveal>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Reveal>
          <Container>
            <SectionHeader
              title={t('homeTestimonialsTitle')}
              subtitle={t('homeTestimonialsSubtitle')}
              align="center"
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </Container>
        </Reveal>
      </section>

      <section className="py-16 sm:py-20">
        <Reveal>
          <Container maxWidth="lg">
            <SectionHeader title={t('homeFaqTitle')} subtitle={t('homeFaqSubtitle')} />
            <FaqAccordion items={faqs.slice(0, 4)} />
            <div className="mt-8 text-center">
              <Link to="/contact" className={buttonVariants({ variant: 'outline' })}>
                {t('btnContactUs')}
              </Link>
            </div>
          </Container>
        </Reveal>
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
        <Reveal>
          <Container className="relative text-center">
            <h2 className="font-display text-3xl font-bold leading-tight text-sand sm:text-4xl">
              {t('homeCtaTitle')}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-sand/75">{t('homeCtaBody')}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/contact" className={buttonVariants({ variant: 'primary', size: 'lg' })}>
                {t('heroPrimaryCta')}
              </Link>
              <Link
                to="/about"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'border-sand/40 text-sand hover:bg-sand/10'
                )}
              >
                {t('navAbout')}
              </Link>
            </div>
          </Container>
        </Reveal>
      </section>
    </>
  )
}
