import { MessageCircle, Phone } from 'lucide-react'
import { useLocale } from '../lib/locale'
import { site } from '../data/site'
import { toWaDigits } from '../lib/format'

export interface WhatsAppButtonProps {
  phone?: string
  message?: string
}

export function WhatsAppButton({ phone = site.whatsapp, message }: WhatsAppButtonProps) {
  const { t } = useLocale()
  const waHref = `https://wa.me/${toWaDigits(phone)}?text=${encodeURIComponent(
    message ?? t('whatsappPrefill')
  )}`
  const telHref = `tel:${site.phone.replace(/[^\d+]/g, '')}`

  return (
    <div
      className="fixed end-4 z-40 flex flex-col gap-3"
      style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <a
        href={telHref}
        aria-label={t('waCallLabel')}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink text-sand shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2"
      >
        <Phone size={22} aria-hidden="true" />
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('heroWhatsAppLabel')}
        className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-success text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2"
      >
        <MessageCircle size={26} aria-hidden="true" />
      </a>
    </div>
  )
}
