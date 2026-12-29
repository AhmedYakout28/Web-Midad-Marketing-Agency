export interface Testimonial {
  id: string
  quote: string
  quoteEn: string
  name: string
  nameEn: string
  role: string
  roleEn: string
  company: string
  companyEn: string
  rating: number
  sample: boolean
}

export const testimonials: Testimonial[] = [
  {
    id: 't-1',
    quote:
      'النتائج اللي رأيناها مع مِداد في أول ثلاثة أشهر كانت أسرع مما كنا متوقعين — وعلامتنا بدأت تتكلم لغة السوق بثقة.',
    quoteEn:
      'The results in our first three months with Midad were faster than we expected — and our brand started speaking the language of the market with confidence.',
    name: 'نور فودز',
    nameEn: 'Nour Fouad',
    role: 'مؤسدة',
    roleEn: 'Founder',
    company: 'مطاعم النيل',
    companyEn: 'Nile Restaurants',
    rating: 5,
    sample: true,
  },
  {
    id: 't-2',
    quote: 'حملة التسويق بالأداء اللي اتخذناها مع مِداد خلّتنا نرى نمواً في المبيعات من أول شهر.',
    quoteEn: 'The performance campaign we ran with Midad gave us our first real month-over-month sales growth.',
    name: 'أحمد محمود',
    nameEn: 'Ahmed Mahmoud',
    role: 'مدير تسويق',
    roleEn: 'Marketing Manager',
    company: 'سوبرماركت كريم',
    companyEn: 'Karim Supermarket',
    rating: 5,
    sample: true,
  },
  {
    id: 't-3',
    quote: 'الإعلانات المدفوعة اللي فعلناه مع مِداد خلّتنا نوصل لأرقام قياسية في المبيعات.',
    quoteEn: 'The paid ads we ran with Midad helped us hit record sales numbers.',
    name: 'سارة محمود',
    nameEn: 'Sara Mahmoud',
    role: 'مديرة تحسين محركات البحث',
    roleEn: 'SEO Director',
    company: 'متجر العرب',
    companyEn: 'Al Arab Store',
    rating: 5,
    sample: true,
  },
  {
    id: 't-4',
    quote: 'مع مِداد بنينوصل لجمهور أوسع ونقدر نخطط حملات على مدار السنة.',
    quoteEn: 'With Midad we reached a wider audience and could plan campaigns throughout the year.',
    name: 'محمد هارون',
    nameEn: 'Mohamed Haroun',
    role: 'مدير المحتوى',
    roleEn: 'Content Director',
    company: 'مصنع الملابس النخيل',
    companyEn: 'Nakhil Garments',
    rating: 5,
    sample: true,
  },
]
