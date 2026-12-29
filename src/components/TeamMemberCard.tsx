import type { TeamMember } from '../data/team'
import { useLocale } from '../lib/locale'
import { AspectImage } from './AspectImage'
import { Card } from './ui/card'

export interface TeamMemberCardProps {
  member: TeamMember
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  const { pick } = useLocale()

  return (
    <Card padding="sm" className="h-full text-center">
      <AspectImage
        src={member.image}
        alt={pick(member.name, member.nameEn)}
        width={400}
        height={400}
        ratio="1 / 1"
        className="rounded-full"
      />
      <div className="p-2">
        <h3 className="font-display mt-2 text-lg font-bold text-ink">
          {pick(member.name, member.nameEn)}
        </h3>
        <p className="text-sm font-medium text-terracotta">{pick(member.role, member.roleEn)}</p>
        <p className="mt-2 text-sm text-ink/70">{pick(member.bio, member.bioEn)}</p>
      </div>
    </Card>
  )
}
