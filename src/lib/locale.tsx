import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { ui } from '../data/ui'
import type { UiStrings } from '../data/ui'

export type Locale = 'ar' | 'en'
export type Dir = 'rtl' | 'ltr'

export interface LocaleContextValue {
  locale: Locale
  setLocale: (next: Locale) => void
  t: (key: keyof UiStrings) => string
  pick: <T,>(ar: T, en: T) => T
  dir: Dir
  lang: 'ar' | 'en'
}

interface LocaleProviderProps {
  children: ReactNode
  defaultLocale?: Locale
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined)

export function LocaleProvider({ children, defaultLocale = 'ar' }: LocaleProviderProps) {
  const [locale, setLocale] = useState<Locale>(defaultLocale)

  /* Switch <html dir/lang> (title ownership lives in SEOHead). */
  useEffect(() => {
    const root = document.documentElement
    root.dir = locale === 'ar' ? 'rtl' : 'ltr'
    root.lang = locale
  }, [locale])

  const t = (key: keyof UiStrings): string => ui[key][locale]
  const pick = <T,>(ar: T, en: T): T => (locale === 'ar' ? ar : en)
  const dir: Dir = locale === 'ar' ? 'rtl' : 'ltr'
  const lang: 'ar' | 'en' = locale

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t, pick, dir, lang }}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider')
  return ctx
}
