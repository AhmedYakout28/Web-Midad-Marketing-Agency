/** Digits-only string for wa.me deep links. Converts leading 0 → 20 (Egypt country code). */
export function toWaDigits(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  if (digits.startsWith('0')) return '20' + digits.slice(1)
  if (digits.startsWith('20')) return digits
  return digits
}

/** Format a number as EGP currency (Arabic Egyptian locale). */
export function formatEgp(n: number): string {
  return new Intl.NumberFormat('ar-EG').format(n) + ' جنيه'
}
