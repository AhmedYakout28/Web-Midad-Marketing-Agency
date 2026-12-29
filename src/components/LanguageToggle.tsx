import { useLocale } from '../lib/locale'

export function LanguageToggle() {
  const { locale, setLocale, t } = useLocale()
  const isArabic = locale === 'ar'
  const label = isArabic ? t('langSwitchToEnglish') : t('langSwitchToArabic')

  return (
    <button
      type="button"
      onClick={() => setLocale(isArabic ? 'en' : 'ar')}
      aria-label={label}
      aria-pressed={!isArabic}
      className="inline-flex h-9 min-w-11 items-center justify-center rounded-md border border-ink/20 px-3 text-sm font-semibold text-ink transition-colors hover:bg-ink/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2"
    >
      {isArabic ? t('langLabelEn') : t('langLabelAr')}
    </button>
  )
}
