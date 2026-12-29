import type { LucideIcon } from 'lucide-react'
import {
  BarChart3,
  Fingerprint,
  Megaphone,
  PenTool,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react'

/** Named icons referenced by data records (e.g. pillar.icon), with a safe fallback. */
export const iconMap: Record<string, LucideIcon> = {
  BarChart3,
  Fingerprint,
  Megaphone,
  PenTool,
  Search,
  Sparkles,
  TrendingUp,
}

export function getIcon(name?: string): LucideIcon {
  return iconMap[name ?? ''] ?? Sparkles
}
