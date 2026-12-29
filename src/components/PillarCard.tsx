import type { Pillar } from '../data/pillars'
import { useLocale } from '../lib/locale'
import { getIcon } from './iconMap'
import { Card } from './ui/card'

export interface PillarCardProps {
  pillar: Pillar
}

export function PillarCard({ pillar }: PillarCardProps) {
  const { pick } = useLocale()
  const Icon = getIcon(pillar.icon)

  return (
    <Card padding="lg" className="group h-full">
      <div
        className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg"
        style={{ backgroundColor: `${pillar.color}1A` }}
      >
        <Icon size={24} style={{ color: pillar.color }} aria-hidden="true" />
      </div>
      <h3 className="font-display mb-2 text-xl font-bold text-ink">
        {pick(pillar.title, pillar.titleEn)}
      </h3>
      <p className="text-ink/70">{pick(pillar.description, pillar.descriptionEn)}</p>
      <div
        className="mt-4 h-px w-12 bg-terracotta"
        aria-hidden="true"
      />
    </Card>
  )
}
