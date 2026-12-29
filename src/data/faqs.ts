export interface FaqItem {
  id: string
  question: string
  questionEn: string
  answer: string
  answerEn: string
}

export const faqs: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'كم تكلفة خدمة مديرية السوشيال ميديا؟',
    questionEn: 'How much does social media management cost?',
    answer: 'تبدأ الأسعار من 35,000 جنيه في الشهر، وتختلف حسب حجم المتابعين.',
    answerEn: 'Social media management starts from EGP 35,000 per month, depending on audience size.',
  },
  {
    id: 'faq-2',
    question: 'هل التسويق بالعربية يحتاج تجهيزات مختلفة؟',
    questionEn: 'Does Arabic marketing need different setup?',
    answer: 'نعم، بنعتبر جوجل عربي ومواقع بالعربية ضرورة أساسية في الاستراتيجية.',
    answerEn: 'Yes, we consider Arabic search engines and Arabic websites as a core strategy.',
  },
  {
    id: 'faq-3',
    question: 'كم يستغرق إطلاق الحملة الإعلانية؟',
    questionEn: 'How long does launching an ad campaign take?',
    answer: 'الحملة الإعلانية الجديدة تبدأ خلال أسبوعين من توقيع العقد.',
    answerEn: 'A new ad campaign starts within two weeks of signing.',
  },
  {
    id: 'faq-4',
    question: 'هل تقدمون الحلول لمصر والخليج معاً؟',
    questionEn: 'Do you offer Egypt and GCC solutions?',
    answer: 'نعم، بنقدر نخدم السوقين المصري والخليجي من خلال فرق مخصصة.',
    answerEn: 'Yes, we serve the Egyptian and GCC markets through dedicated teams.',
  },
  {
    id: 'faq-5',
    question: 'كيف يتم احتساب الميزانية الإعلانية؟',
    questionEn: 'How is the ad budget calculated?',
    answer: 'الميزانية تبدأ من 15,000 جنيه للحملة الإعلانية الأساسية.',
    answerEn: 'The budget starts from EGP 15,000 for the basic ad campaign.',
  },
  {
    id: 'faq-6',
    question: 'هل تتعاملون مع العميل أثناء رمضان؟',
    questionEn: 'Do you work with clients during Ramadan?',
    answer: 'نعم، بنواصل الخدمات مع عملائنا أثناء شهر رمضان.',
    answerEn: 'Yes, we continue services with our clients during Ramadan.',
  },
  {
    id: 'faq-7',
    question: 'هل الأسعار تشمل الإنتاج الإعلاني؟',
    questionEn: 'Do prices include creative production?',
    answer: 'بعض الأسعار تشمل الإنتاج وبعضها يخصم منه، حسب الباقة.',
    answerEn: 'Some prices include production and others deduct it, depending on the package.',
  },
  {
    id: 'faq-8',
    question: 'كم يحتاج العميل من وقت للبدء؟',
    questionEn: 'How much time does the client need to start?',
    answer: 'نوفر فريقاً جاهزاً خلال أسبوع من توقيع العقد.',
    answerEn: 'We provide a ready team within a week of signing.',
  },
]
