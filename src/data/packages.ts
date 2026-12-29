export interface Package {
  id: string
  name: string
  nameEn: string
  price: string
  priceLabel: string
  priceLabelEn: string
  features: string[]
  featuresEn: string[]
  cta: string
  ctaEn: string
  popular?: boolean
}

export const packages: Package[] = [
  {
    id: 'launch',
    name: 'بداية',
    nameEn: 'Launch',
    price: '15,000',
    priceLabel: 'في الشهر',
    priceLabelEn: 'Per month',
    features: ['إدارة وسائل التواصل الأساسية', 'محتوى لمدة شهرين', 'ردود سريعة على الرسائل', 'تقرير شهري أساسي'],
    featuresEn: ['Basic social media management', 'Two months of content', 'Fast replies to messages', 'Basic monthly report'],
    cta: 'ابدأ رحلتك',
    ctaEn: 'Start your journey',
    popular: false,
  },
  {
    id: 'growth',
    name: 'نمو',
    nameEn: 'Growth',
    price: '75,000',
    priceLabel: 'في الشهر',
    priceLabelEn: 'Per month',
    features: ['إدارة وسائل التواصل كاملة', 'حملة محتوى شهرية', 'إدارة إعلانات مدفوعة', 'تحليل الأداء', 'تقسيم الجمهور'],
    featuresEn: ['Full social media management', 'Monthly content campaign', 'Paid ads management', 'Performance analysis', 'Audience segmentation'],
    cta: 'احجز نمو',
    ctaEn: 'Book growth',
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'مؤسسي',
    nameEn: 'Enterprise',
    price: '150,000',
    priceLabel: 'لمشروع',
    priceLabelEn: 'Per project',
    features: ['هوية بصرية متكاملة', 'حملة إعلانية موسعة', 'فريق إنتاج كامل', 'دراسة جدوى', 'تقارير شهرية'],
    featuresEn: ['Complete visual identity', 'Extended ad campaign', 'Full production team', 'Feasibility study', 'Monthly reports'],
    cta: 'ابدأ مشروعك',
    ctaEn: 'Start your project',
    popular: false,
  },
]
