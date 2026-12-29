export interface CaseStudy {
  id: string
  title: string
  titleEn: string
  sector: string
  sectorEn: string
  image: string
  client: string
  clientEn: string
  challenge: string
  challengeEn: string
  solution: string
  solutionEn: string
  result: string
  resultEn: string
  metric: string
  metricLabel: string
  metricLabelEn: string
  slug: string
  featured: boolean
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'cs-1',
    slug: 'nile-restaurants-social',
    title: 'حملة توسع مطعم النيل على السوشيال ميديا',
    titleEn: 'Nile Restaurants — social expansion',
    sector: 'قطاع الأغذية',
    sectorEn: 'Food & Beverage',
    image: '/images/placeholder-1.svg',
    client: 'مطاعم النيل',
    clientEn: 'Nile Restaurants',
    challenge: 'المطاعم كانت محتاجة نمواً واضحاً في المبيعات خلال موسم الذروة، ووسائل التواصل كانت محدودة.',
    challengeEn: 'The restaurants needed clear sales growth during peak season, and social media was limited.',
    solution: 'خططنا ونفّذنا حملة تسويق محلية موجهة للجمهور المصري، وأعَدّلنا التقويم الإعلاني.',
    solutionEn: 'We planned and executed a local marketing campaign aimed at the Egyptian audience, and adjusted the ad calendar.',
    result: 'المطاعم رجعت على دفعات شراء محلية خلال الموسم، وبدأت المبيعات تتجه للإيجابية.',
    resultEn: 'The restaurants rebounded on local purchases during the season, and sales turned positive.',
    metric: '78%',
    metricLabel: 'من عملاء مؤهلين',
    metricLabelEn: 'Of qualified clients',
    featured: true,
  },
  {
    id: 'cs-2',
    slug: 'karim-supermarket-brand',
    title: 'إحياء العلامة التجارية في سوبرماركت كريم',
    titleEn: 'Karim Supermarket brand revival',
    sector: 'قطاع السوبرماركت',
    sectorEn: 'Supermarket',
    image: '/images/placeholder-2.svg',
    client: 'سوبرماركت كريم',
    clientEn: 'Karim Supermarket',
    challenge: 'المتجر كان معروفاً محلياً بس، ولم تكن العلامة التجارية واضحة في السوق.',
    challengeEn: 'The store was known locally only, and the brand was not clear in the market.',
    solution: 'بنينا هوية بصرية جديدة وربطناه بحملة إعلانية ضخمة.',
    solutionEn: 'We built a new visual identity and linked it to a large ad campaign.',
    result: 'العلامة تحسنت مكانتها في السوق خلال ربع سنة.',
    resultEn: 'The brand improved its market position within a quarter.',
    metric: '3.2x',
    metricLabel: 'نمو المبيعات',
    metricLabelEn: 'Sales growth',
    featured: true,
  },
  {
    id: 'cs-3',
    slug: 'al-arab-store-ecom',
    title: 'تحسين محركات البحث لمتجر العرب للبيع الإلكتروني',
    titleEn: 'Al Arab Store — SEO for e-commerce',
    sector: 'التجارة الإلكترونية',
    sectorEn: 'E-commerce',
    image: '/images/placeholder-3.svg',
    client: 'متجر العرب',
    clientEn: 'Al Arab Store',
    challenge: 'متجر إلكتروني مع محتوى ضعيف وترتيب عالي في نتائج البحث.',
    challengeEn: 'An e-commerce store with weak content and low search rankings.',
    solution: 'نفّذنا برنامج SEO شامل: كلمات مفتاحية، محتوى، تسلسل.',
    solutionEn: 'We executed a comprehensive SEO program: keywords, content, structure.',
    result: 'زيادة واضحة في الزيارات العضوية والمبيعات.',
    resultEn: 'A clear increase in organic traffic and sales.',
    metric: '2.4x',
    metricLabel: 'زيادة المبيعات',
    metricLabelEn: 'Sales growth',
    featured: true,
  },
  {
    id: 'cs-4',
    slug: 'nakhil-garments-video',
    title: 'فيديو علامة تجارية لمصنع الملابس النخيل',
    titleEn: 'Nakhil Garments — brand film',
    sector: 'الصناعة',
    sectorEn: 'Manufacturing',
    image: '/images/placeholder-4.svg',
    client: 'مصنع الملابس النخيل',
    clientEn: 'Nakhil Garments',
    challenge: 'المصنع كان معروفاً بجودة منتجاته، لكن العلامة التجارية لم تكن معروفة.',
    challengeEn: 'The factory was known for product quality, but the brand was not known.',
    solution: 'إنتجنا فيلم علامة تجارية ووسّع نطاق العلامة.',
    solutionEn: 'We produced a brand film and expanded the brand’s scope.',
    result: 'زيادة الوعي بالعلامة في قطاع الأزياء.',
    resultEn: 'Increased brand awareness in the fashion sector.',
    metric: '41%',
    metricLabel: 'زيادة الوعي',
    metricLabelEn: 'Awareness increase',
    featured: false,
  },
  {
    id: 'cs-5',
    slug: 'siwa-dates-export',
    title: 'حملة تصدير تمور سيوة إلى الخليج',
    titleEn: 'Siwa dates export campaign for the Gulf',
    sector: 'تصدير أغذية',
    sectorEn: 'Food Export',
    image: '/images/placeholder-5.svg',
    client: 'واحة سيوة للتمور',
    clientEn: 'Siwa Oasis Dates',
    challenge: 'واحة سيوة للتمور كانت محتاجة حملة تسويقية قوية لتصدير التمور الموزعة.',
    challengeEn: 'The Siwa Oasis dates farm needed a strong marketing campaign to export its packaged dates.',
    solution: 'خططنا ونفّذنا حملة تسويق إعلانية ومحتوى لعلامة واحة سيوة للتمور.',
    solutionEn: 'We planned and executed an ad and content campaign for the Siwa Oasis dates brand.',
    result: 'زيادة الوعي بالعلامة وطلب تصدير التمور.',
    resultEn: 'Increased brand awareness and export demand.',
    metric: '12M',
    metricLabel: 'وصول إعلاني',
    metricLabelEn: 'Ad reach',
    featured: false,
  },
  {
    id: 'cs-6',
    slug: 'cairo-fintech-pr',
    title: 'حملة علاقات عامة لمشروع التقنية المصرية',
    titleEn: 'Egypt fintech — PR campaign',
    sector: 'التقنية المالية',
    sectorEn: 'Fintech',
    image: '/images/placeholder-6.svg',
    client: 'مشروع النخبة التقنية',
    clientEn: 'Nakhba Tech',
    challenge: 'المشروع التقني الجديد كان غير معروف.',
    challengeEn: 'The new tech project was unknown.',
    solution: 'أطلقنا حملة علاقات عامة وصحفية.',
    solutionEn: 'We launched a PR campaign and media coverage.',
    result: 'حصل المشروع على تغطية إعلامية واسعة.',
    resultEn: 'The project gained wide media coverage.',
    metric: '9',
    metricLabel: 'وسائل إعلامية',
    metricLabelEn: 'Media outlets',
    featured: false,
  },
]
