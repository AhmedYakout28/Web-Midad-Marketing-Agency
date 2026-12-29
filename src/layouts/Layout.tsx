import { Outlet } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { useLocale } from '../lib/locale'

export function Layout() {
  const { t } = useLocale()

  return (
    <div className="flex min-h-dvh flex-col bg-sand">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-surface focus:px-4 focus:py-2 focus:text-ink focus:ring-2 focus:ring-terracotta"
      >
        {t('skipToContent')}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
