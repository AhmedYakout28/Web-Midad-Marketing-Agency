import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { SEOHead } from '../components/SEOHead'
import { SectionHeader } from '../components/SectionHeader'
import { Card } from '../components/ui/card'
import { Container } from '../components/ui/container'
import { branches } from '../data/branches'
import { toWaDigits } from '../lib/format'
import { useLocale } from '../lib/locale'
import type { Branch } from '../data/branches'

function BranchPanel({ branch }: { branch: Branch }) {
  const { t, pick } = useLocale()

  return (
    <Card padding="lg" className={branch.primary ? 'ring-2 ring-terracotta' : undefined}>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <h3 className="font-display text-lg font-bold text-ink">
          {pick(branch.city, branch.cityEn)} — {pick(branch.neighborhood, branch.neighborhoodEn)}
        </h3>
        {branch.primary && (
          <span className="rounded bg-terracotta px-2 py-0.5 text-xs font-semibold text-white">
            {t('branchPrimaryLabel')}
          </span>
        )}
        {branch.gcc && (
          <span className="rounded bg-ink px-2 py-0.5 text-xs font-semibold text-sand">
            {t('branchGccLabel')}
          </span>
        )}
      </div>

      <div className="space-y-2 text-sm leading-relaxed text-ink/70">
        <p className="flex items-start gap-2">
          <MapPin size={16} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
          {pick(branch.address, branch.addressEn)}
        </p>
        <p className="flex items-start gap-2">
          <Clock size={16} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
          <span>
            <span className="font-semibold text-ink">{t('branchHoursLabel')}: </span>
            {pick(branch.hours, branch.hoursEn)}
          </span>
        </p>
        <p>
          <span className="font-semibold text-ink">{t('branchCoverageLabel')}: </span>
          {pick(branch.coverage, branch.coverageEn)}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4 text-sm">
        <a href={`tel:${branch.landline.replace(/[^\d+]/g, '')}`} className="inline-flex items-center gap-1 text-ink hover:text-terracotta">
          <Phone size={16} aria-hidden="true" />
          <span className="sr-only">{t('branchCallLabel')}: </span>
          {branch.landline}
        </a>
        <a href={`tel:${branch.mobile.replace(/[^\d+]/g, '')}`} className="inline-flex items-center gap-1 text-ink hover:text-terracotta">
          <Phone size={16} aria-hidden="true" />
          <span className="sr-only">{t('branchMobileLabel')}: </span>
          {branch.mobile}
        </a>
        <a
          href={`https://wa.me/${toWaDigits(branch.whatsapp)}?text=${encodeURIComponent(t('whatsappPrefill'))}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-terracotta hover:underline"
          aria-label={t('branchWhatsappLabel')}
        >
          <MessageCircle size={16} aria-hidden="true" />
          {t('branchWhatsappLabel')}
        </a>
        <a href={`mailto:${branch.email}`} className="inline-flex items-center gap-1 text-ink hover:text-terracotta" aria-label={t('branchEmailLabel')}>
          <Mail size={16} aria-hidden="true" />
          {branch.email}
        </a>
        <a
          href={branch.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-ink hover:text-terracotta"
          aria-label={t('branchMapLabel')}
        >
          <MapPin size={16} aria-hidden="true" />
          {t('branchMapLabel')}
        </a>
      </div>
    </Card>
  )
}

export function Branches() {
  const { t } = useLocale()
  const egyptBranches = branches.filter((branch) => !branch.gcc)
  const gccBranches = branches.filter((branch) => branch.gcc)

  return (
    <>
      <SEOHead title={t('seoBranchesTitle')} description={t('seoBranchesDescription')} />
      <section className="bg-ink py-16 text-sand sm:py-20">
        <Container>
          <p className="text-sm font-semibold text-terracotta">{t('breadcrumbBranches')}</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            {t('sectionBranches')}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-sand/75">{t('branchesIntroSubtitle')}</p>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <SectionHeader title={t('homeBranchesEgypt')} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {egyptBranches.map((branch) => (
              <BranchPanel key={branch.id} branch={branch} />
            ))}
          </div>

          <div className="mt-14">
            <SectionHeader title={t('homeBranchesGcc')} />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {gccBranches.map((branch) => (
                <BranchPanel key={branch.id} branch={branch} />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
