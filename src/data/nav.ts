export interface NavItem {
  label: string
  labelEn: string
  href: string
}

export const navItems: NavItem[] = [
  { label: 'الرئيسية', labelEn: 'Home', href: '/' },
  { label: 'عن الوكالة', labelEn: 'About', href: '/about' },
  { label: 'الخدمات', labelEn: 'Services', href: '/services' },
  { label: 'الأعمال', labelEn: 'Work', href: '/work' },
  { label: 'الفروع', labelEn: 'Branches', href: '/branches' },
  { label: 'تواصل معنا', labelEn: 'Contact', href: '/contact' },
]
