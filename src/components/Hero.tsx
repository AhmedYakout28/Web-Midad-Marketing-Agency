import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { useLocale } from '../lib/locale'
import { site } from '../data/site'
import { toWaDigits } from '../lib/format'
import { buttonVariants, cn } from './ui/button'
import { Container } from './ui/container'

export interface HeroProps {
  title?: string
  subtitle?: string
  primaryHref?: string
  secondaryHref?: string
}

export function Hero({
  title,
  subtitle,
  primaryHref = '/contact',
  secondaryHref = '/contact',
}: HeroProps) {
  const { t } = useLocale()
  const waHref = `https://wa.me/${toWaDigits(site.whatsapp)}?text=${encodeURIComponent(t('whatsappPrefill'))}`

  return (
    <section className="relative overflow-hidden bg-ink py-20 lg:py-28" aria-labelledby="hero-title">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(194, 65, 12, 0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(194, 65, 12, 0.6) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <h1
            id="hero-title"
            className="font-display mb-6 text-4xl font-extrabold leading-tight text-sand sm:text-5xl lg:text-6xl"
          >
            {title ?? t('heroTitle')}
          </h1>
          <p className="mb-8 text-lg text-sand/80 sm:text-xl">{subtitle ?? t('heroSubtitle')}</p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to={primaryHref} className={buttonVariants({ variant: 'primary', size: 'lg' })}>
              {t('heroPrimaryCta')}
            </Link>
            <Link
              to={secondaryHref}
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'border-sand/40 text-sand hover:bg-sand/10'
              )}
            >
              {t('heroSecondaryCta')}
            </Link>
          </div>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-terracotta hover:text-terracotta/80"
          >
            <MessageCircle size={18} aria-hidden="true" />
            {t('heroWhatsAppLabel')}
          </a>
        </div>
      </Container>
    </section>
  )
}
