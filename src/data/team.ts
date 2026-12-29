export interface TeamMember {
  id: string
  name: string
  nameEn: string
  role: string
  roleEn: string
  image: string
  bio: string
  bioEn: string
}

export const teamMembers: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'كريم عبد الفتاح',
    nameEn: 'Karim Abdel Fattah',
    role: 'مدير إدارة الحملات',
    roleEn: 'Campaign Director',
    image: '/images/placeholder-7.svg',
    bio: 'كبير فريق التسويق بالمحتوى والحملات، خبرة أكتر من 12 سنة في السوق المصري.',
    bioEn: 'Lead campaign strategist with over 12 years of experience in the Egyptian market.',
  },
  {
    id: 'tm-2',
    name: 'سوسن نصر',
    nameEn: 'Sousan Naser',
    role: 'مدير العلامة التجارية',
    roleEn: 'Brand Director',
    image: '/images/placeholder-8.svg',
    bio: 'مسؤولة عن الهوية البصرية والعلامات التجارية الجديدة.',
    bioEn: 'In charge of visual identity and new brand launches.',
  },
  {
    id: 'tm-3',
    name: 'أحمد رزق',
    nameEn: 'Ahmed Rizq',
    role: 'مدير التسويق الرقمي',
    roleEn: 'Digital Marketing Director',
    image: '/images/placeholder-9.svg',
    bio: 'خبير في السيو والإعلانات المدفوعة على ميتا وتيك توك.',
    bioEn: 'Expert in SEO and paid ads on Meta and TikTok.',
  },
  {
    id: 'tm-4',
    name: 'هند محمود',
    nameEn: 'Hind Mahmoud',
    role: 'مدير المحتوى والإبداع',
    roleEn: 'Content & Creative Director',
    image: '/images/placeholder-10.svg',
    bio: 'مسؤولة عن إنتاج المحتوى والتدوين والإبداع.',
    bioEn: 'In charge of content production and creative work.',
  },
  {
    id: 'tm-5',
    name: 'محمد شريف',
    nameEn: 'Mohamed Sherif',
    role: 'مدير الأداء',
    roleEn: 'Performance Director',
    image: '/images/placeholder-11.svg',
    bio: 'خبير في التسويق بالأداء وقياس النتائج بالأرقام.',
    bioEn: 'Expert in performance marketing and measurement.',
  },
]
