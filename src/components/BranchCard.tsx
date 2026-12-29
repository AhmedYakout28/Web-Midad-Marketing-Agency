import type { Branch } from '../data/branches'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useLocale } from '../lib/locale'
import { toWaDigits } from '../lib/format'
import { Card } from './ui/card'

export interface BranchCardProps {
  branch: Branch
}

export function BranchCard({ branch }: BranchCardProps) {
  const { t, pick } = useLocale()
  const telHref = `tel:${branch.landline.replace(/[^\d+]/g, '')}`
  const waHref = `https://wa.me/${toWaDigits(branch.whatsapp)}?text=${encodeURIComponent(t('whatsappPrefill'))}`

  return (
    <Card padding="lg" className="h-full">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <h3 className="font-display text-lg font-bold text-ink">
          {pick(branch.city, branch.cityEn)} — {pick(branch.neighborhood, branch.neighborhoodEn)}
        </h3>
        <div className="flex flex-wrap gap-2">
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
      </div>

      <p className="mb-2 text-sm text-ink/70">{pick(branch.address, branch.addressEn)}</p>
      <p className="mb-1 text-sm text-ink/60">{pick(branch.hours, branch.hoursEn)}</p>
      <p className="mb-4 text-sm text-ink/60">{pick(branch.coverage, branch.coverageEn)}</p>

      <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-border pt-4 text-sm">
        <a
          href={telHref}
          className="inline-flex items-center gap-1 font-medium text-ink hover:text-terracotta"
          aria-label={`${t('branchCallLabel')}: ${branch.landline}`}
        >
          <Phone size={16} aria-hidden="true" />
          {t('branchCallLabel')}
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-ink hover:text-terracotta"
          aria-label={t('branchWhatsappLabel')}
        >
          <MessageCircle size={16} aria-hidden="true" />
          {t('branchWhatsappLabel')}
        </a>
        <a
          href={`mailto:${branch.email}`}
          className="inline-flex items-center gap-1 font-medium text-ink hover:text-terracotta"
          aria-label={t('branchEmailLabel')}
        >
          <Mail size={16} aria-hidden="true" />
          {t('branchEmailLabel')}
        </a>
        <a
          href={branch.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-terracotta hover:text-terracotta/80"
        >
          <MapPin size={16} aria-hidden="true" />
          {t('branchMapLabel')}
        </a>
      </div>
    </Card>
  )
}
