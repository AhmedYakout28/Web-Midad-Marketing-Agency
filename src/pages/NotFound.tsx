import { Link } from 'react-router-dom'
import { buttonVariants } from '../components/ui/button'
import { Container } from '../components/ui/container'
import { SEOHead } from '../components/SEOHead'
import { useLocale } from '../lib/locale'

export function NotFound() {
  const { t } = useLocale()

  return (
    <>
      <SEOHead title={t('notFoundTitle')} description={t('notFoundBody')} />
      <section className="flex flex-1 items-center justify-center py-24">
        <Container className="text-center">
          <p className="font-display text-6xl font-extrabold text-terracotta" aria-hidden="true">
            404
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold text-ink sm:text-4xl">{t('notFoundTitle')}</h1>
          <p className="mx-auto mt-4 max-w-lg leading-relaxed text-ink/70">{t('notFoundBody')}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/" className={buttonVariants({ variant: 'primary' })}>
              {t('notFoundLink')}
            </Link>
            <Link to="/services" className={buttonVariants({ variant: 'outline' })}>
              {t('notFoundServices')}
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
