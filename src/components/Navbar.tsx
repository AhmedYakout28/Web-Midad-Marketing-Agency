import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useLocale } from '../lib/locale'
import { navItems } from '../data/nav'
import { site } from '../data/site'
import { buttonVariants, cn } from './ui/button'
import { Container } from './ui/container'
import { LanguageToggle } from './LanguageToggle'

export function Navbar() {
  const { t, pick } = useLocale()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const linkClass = ({ isActive }: { isActive: boolean }): string =>
    cn(
      'rounded-md px-3 py-2 text-sm font-medium transition-colors',
      isActive ? 'bg-ink/10 text-ink' : 'text-ink/70 hover:bg-ink/5 hover:text-ink'
    )

  return (
    <header className="sticky top-0 z-50 w-full border-b border-ink/10 bg-surface/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="font-display text-2xl font-bold text-ink"
          aria-label={pick(site.name, site.nameEn)}
        >
          {pick(site.name, site.nameEn)}
        </Link>

        <nav aria-label={t('navMainLabel')} className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.href} to={item.href} end={item.href === '/'} className={linkClass}>
              {pick(item.label, item.labelEn)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageToggle />
          <Link to="/contact" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
            {t('navCta')}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink hover:bg-ink/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t('navCloseMenu') : t('navOpenMenu')}
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </Container>

      {open && (
        <div id="mobile-menu" className="border-t border-ink/10 bg-surface md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) => cn(linkClass({ isActive }), 'block')}
              >
                {pick(item.label, item.labelEn)}
              </NavLink>
            ))}
            <div className="mt-3 flex items-center justify-between gap-3 border-t border-ink/10 pt-3">
              <LanguageToggle />
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className={cn(buttonVariants({ variant: 'primary', size: 'sm' }), 'flex-1 text-center')}
              >
                {t('navCta')}
              </Link>
            </div>
          </Container>
        </div>
      )}
    </header>
  )
}
