import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from '@headlessui/react'
import { ChevronDown } from 'lucide-react'
import type { FaqItem } from '../data/faqs'
import { useLocale } from '../lib/locale'

export interface FaqAccordionProps {
  items: FaqItem[]
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const { pick } = useLocale()

  return (
    <div className="divide-y divide-border rounded-lg border border-border bg-surface">
      {items.map((item) => (
        <Disclosure as="div" key={item.id} className="px-5">
          <DisclosureButton className="flex w-full items-center justify-between gap-4 py-4 text-start text-base font-semibold text-ink hover:text-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta">
            <span>{pick(item.question, item.questionEn)}</span>
            <ChevronDown size={20} className="shrink-0 text-terracotta" aria-hidden="true" />
          </DisclosureButton>
          <DisclosurePanel className="pb-4 text-sm text-ink/70">
            {pick(item.answer, item.answerEn)}
          </DisclosurePanel>
        </Disclosure>
      ))}
    </div>
  )
}
