export interface Pillar {
  id: string
  title: string
  titleEn: string
  description: string
  descriptionEn: string
  icon: string
  color: string
  serviceIds: string[]
}

export const pillars: Pillar[] = [
  {
    id: 'brand',
    title: 'الهوية والإبداع',
    titleEn: 'Brand & Creative',
    description: 'نصنع الهوية البصرية ونخطط الحملات الإبداعية اللي بتوصل لقلب جمهورك.',
    descriptionEn: 'We craft visual identity and creative campaigns that reach your audience’s heart.',
    icon: 'Fingerprint',
    color: '#C2410C',
    serviceIds: ['brand-strategy', 'creative-campaigns', 'graphic-design', 'video-production'],
  },
  {
    id: 'digital',
    title: 'التسويق الرقمي والاجتماعي',
    titleEn: 'Digital & Social',
    description: 'ندير حضورك الرقمي وتواصلك مع جمهورك على السوشيال ميديا والمجتمعات.',
    descriptionEn: 'We manage your digital presence across social platforms and communities.',
    icon: 'Megaphone',
    color: '#0B1220',
    serviceIds: ['social-media', 'influencer-marketing', 'seo', 'sem'],
  },
  {
    id: 'performance',
    title: 'الشراء الإعلاني والأداء',
    titleEn: 'Paid Media & Performance',
    description: 'بنخطط ونشتري الحملات الإعلانية مدفوعة ونقيس النتائج بالأرقام.',
    descriptionEn: 'We plan and buy paid campaigns and measure performance by the numbers.',
    icon: 'TrendingUp',
    color: '#1E7A46',
    serviceIds: ['media-buying', 'paid-social', 'performance-marketing'],
  },
  {
    id: 'content',
    title: 'المحتوى والعلاقات العامة والسمعة',
    titleEn: 'Content, PR & Reputation',
    description: 'بننتج المحتوى وندير العلامة من السمعة الإلكترونية.',
    descriptionEn: 'We create content and manage brand reputation.',
    icon: 'PenTool',
    color: '#B45309',
    serviceIds: ['content-creation', 'pr', 'reputation-management'],
  },
  {
    id: 'research',
    title: 'البيانات والأبحاث وتجربة العملاء',
    titleEn: 'Data, Research & Experience',
    description: 'بنحلل السوق ونقيس احتياجات عملائك قبل ما نبدأ أي حملة.',
    descriptionEn: 'We research markets and measure customer experience before campaigns.',
    icon: 'BarChart3',
    color: '#6B5B4B',
    serviceIds: ['market-research', 'crm'],
  },
]
