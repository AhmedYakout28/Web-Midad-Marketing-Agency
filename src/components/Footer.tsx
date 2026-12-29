import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useLocale } from '../lib/locale'
import { navItems } from '../data/nav'
import { site } from '../data/site'
import { toWaDigits } from '../lib/format'
import { Container } from './ui/container'

export function Footer() {
  const { t, pick } = useLocale()
  const telHref = `tel:${site.phone.replace(/[^\d+]/g, '')}`
  const waHref = `https://wa.me/${toWaDigits(site.whatsapp)}?text=${encodeURIComponent(t('whatsappPrefill'))}`

  return (
    <footer className="border-t border-ink/10 bg-ink text-sand">
      <Container className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="font-display mb-4 text-2xl font-bold">{pick(site.name, site.nameEn)}</p>
          <p className="mb-6 text-sm text-sand/70">{t('footerTagline')}</p>
          <ul className="space-y-3 text-sm text-sand/80">
            <li className="flex items-start gap-2">
              <MapPin size={18} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
              <span>{t('footerAddress')}</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock size={18} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
              <span>{t('footerHours')}</span>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={18} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="hover:text-terracotta">
                {t('footerEmail')}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Phone size={18} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
              <a href={telHref} dir="ltr" className="hover:text-terracotta">
                {t('footerPhone')}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MessageCircle size={18} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
              <a href={waHref} target="_blank" rel="noopener noreferrer" dir="ltr" className="hover:text-terracotta">
                {t('footerWhatsApp')}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-4 font-semibold text-white">{t('footerQuickLinks')}</p>
          <ul className="space-y-2 text-sm text-sand/80">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link to={item.href} className="hover:text-terracotta">
                  {pick(item.label, item.labelEn)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-semibold text-white">{t('navCta')}</p>
          <p className="mb-4 text-sm text-sand/70">{t('footerCtaText')}</p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-md bg-terracotta px-4 py-2 text-sm font-semibold text-white hover:bg-terracotta/90"
          >
            {t('navCta')}
          </Link>
        </div>
      </Container>

      <div className="border-t border-sand/10">
        <Container className="flex flex-col items-center justify-between gap-3 pb-24 pt-6 text-sm text-sand/60 sm:py-6">
          <p>{t('footerCopyright')}</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-terracotta">
              {t('footerPrivacy')}
            </Link>
            <Link to="/terms" className="hover:text-terracotta">
              {t('footerTerms')}
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  )
}
