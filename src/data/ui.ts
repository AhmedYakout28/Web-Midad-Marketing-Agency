export interface LocaleString {
  ar: string
  en: string
}

export interface UiStrings {
  /* ---------- Brand ---------- */
  siteTitle: LocaleString
  /* ---------- Nav ---------- */
  navHome: LocaleString
  navAbout: LocaleString
  navServices: LocaleString
  navWork: LocaleString
  navBranches: LocaleString
  navContact: LocaleString
  navCta: LocaleString

  /* ---------- Hero ---------- */
  heroTitle: LocaleString
  heroSubtitle: LocaleString
  heroPrimaryCta: LocaleString
  heroSecondaryCta: LocaleString
  heroWhatsAppLabel: LocaleString

  /* ---------- Section labels ---------- */
  sectionServices: LocaleString
  sectionBranches: LocaleString
  sectionWork: LocaleString
  sectionAbout: LocaleString
  sectionContact: LocaleString

  /* ---------- Contact form ---------- */
  formNameLabel: LocaleString
  formNamePlaceholder: LocaleString
  formCompanyLabel: LocaleString
  formCompanyPlaceholder: LocaleString
  formEmailLabel: LocaleString
  formEmailPlaceholder: LocaleString
  formPhoneLabel: LocaleString
  formPhonePlaceholder: LocaleString
  formBudgetLabel: LocaleString
  formServiceLabel: LocaleString
  formMessageLabel: LocaleString
  formMessagePlaceholder: LocaleString
  formSubmitLabel: LocaleString
  formErrorRequired: LocaleString
  formErrorEmail: LocaleString
  formErrorPhone: LocaleString
  formSuccessTitle: LocaleString
  formSuccessBody: LocaleString

  /* ---------- Footer ---------- */
  footerTagline: LocaleString
  footerAddress: LocaleString
  footerHours: LocaleString
  footerEmail: LocaleString
  footerPhone: LocaleString
  footerWhatsApp: LocaleString
  footerCopyright: LocaleString
  footerPrivacy: LocaleString
  footerTerms: LocaleString

  /* ---------- 404 ---------- */
  notFoundTitle: LocaleString
  notFoundBody: LocaleString
  notFoundLink: LocaleString

  /* ---------- Breadcrumbs ---------- */
  breadcrumbHome: LocaleString
  breadcrumbServices: LocaleString
  breadcrumbWork: LocaleString
  breadcrumbBranches: LocaleString
  breadcrumbAbout: LocaleString
  breadcrumbContact: LocaleString

  /* ---------- Filter chips ---------- */
  filterAll: LocaleString
  filterBranding: LocaleString
  filterDigital: LocaleString
  filterMedia: LocaleString
  filterContent: LocaleString

  /* ---------- Buttons ---------- */
  btnDetails: LocaleString
  btnReadMore: LocaleString
  btnContactUs: LocaleString
  btnBookConsultation: LocaleString

  /* ---------- App placeholder ---------- */
  appUnderConstruction: LocaleString

  /* ---------- Error fallback ---------- */
  errorFallbackTitle: LocaleString
  errorRetry: LocaleString

  /* ---------- Shared component chrome (Phase 3) ---------- */
  navOpenMenu: LocaleString
  navCloseMenu: LocaleString
  langSwitchToEnglish: LocaleString
  langSwitchToArabic: LocaleString
  langLabelEn: LocaleString
  langLabelAr: LocaleString
  footerQuickLinks: LocaleString
  footerCtaText: LocaleString
  formErrorMessageMin: LocaleString
  formSelectService: LocaleString
  formWhatsappCta: LocaleString
  branchMapLabel: LocaleString
  branchCallLabel: LocaleString
  branchEmailLabel: LocaleString
  branchWhatsappLabel: LocaleString
  imageFallbackAlt: LocaleString
  packagePopularBadge: LocaleString
  testimonialRating: LocaleString
  testimonialSample: LocaleString
  serviceDeliverablesLabel: LocaleString
  waCallLabel: LocaleString
  pillarServicesLabel: LocaleString
  formSuccessReset: LocaleString

  /* ---------- Phase 3 (executor additions) ---------- */
  whatsappPrefill: LocaleString
  navMainLabel: LocaleString
  formSelectBudget: LocaleString
  branchPrimaryLabel: LocaleString
  branchGccLabel: LocaleString

  /* ---------- Phase 4 (layout + home) ---------- */
  skipToContent: LocaleString
  homePillarsTitle: LocaleString
  homePillarsSubtitle: LocaleString
  homeServicesSubtitle: LocaleString
  btnAllServices: LocaleString
  homeWorkSubtitle: LocaleString
  btnAllWork: LocaleString
  homeBranchesEgypt: LocaleString
  homeBranchesGcc: LocaleString
  homePackagesTitle: LocaleString
  homePackagesSubtitle: LocaleString
  homeTestimonialsTitle: LocaleString
  homeTestimonialsSubtitle: LocaleString
  homeFaqTitle: LocaleString
  homeFaqSubtitle: LocaleString
  homeCtaTitle: LocaleString
  homeCtaBody: LocaleString

  /* ---------- Phase 5 (remaining pages) ---------- */
  detailPillarLabel: LocaleString
  detailKpiLabel: LocaleString
  detailPriceBandTitle: LocaleString
  detailRelatedTitle: LocaleString
  detailCtaTitle: LocaleString
  detailCtaBody: LocaleString
  servicesIntroSubtitle: LocaleString
  branchesIntroSubtitle: LocaleString
  branchMobileLabel: LocaleString
  branchHoursLabel: LocaleString
  branchCoverageLabel: LocaleString
  workIntroSubtitle: LocaleString
  filterSectorsLabel: LocaleString
  caseClientLabel: LocaleString
  caseSectorLabel: LocaleString
  workChallengeTitle: LocaleString
  workSolutionTitle: LocaleString
  workResultTitle: LocaleString
  workMetricTitle: LocaleString
  workNextTitle: LocaleString
  aboutStoryTitle: LocaleString
  aboutValuesTitle: LocaleString
  aboutTeamTitle: LocaleString
  aboutValue1Title: LocaleString
  aboutValue1Body: LocaleString
  aboutValue2Title: LocaleString
  aboutValue2Body: LocaleString
  aboutValue3Title: LocaleString
  aboutValue3Body: LocaleString
  aboutValue4Title: LocaleString
  aboutValue4Body: LocaleString
  aboutReachTitle: LocaleString
  aboutReachBody: LocaleString
  contactFormTitle: LocaleString
  contactQuickPickTitle: LocaleString
  contactWhatsappTitle: LocaleString
  notFoundServices: LocaleString

  /* ---------- SEO (Phase 6) ---------- */
  seoHomeTitle: LocaleString
  seoHomeDescription: LocaleString
  seoServicesTitle: LocaleString
  seoServicesDescription: LocaleString
  seoBranchesTitle: LocaleString
  seoBranchesDescription: LocaleString
  seoWorkTitle: LocaleString
  seoWorkDescription: LocaleString
  seoAboutTitle: LocaleString
  seoAboutDescription: LocaleString
  seoContactTitle: LocaleString
  seoContactDescription: LocaleString
}

export const ui: UiStrings = {
  siteTitle: { ar: 'مِداد — وكالة تسويق متكاملة في مصر', en: 'Midad — Full-service marketing agency in Egypt' },
  navHome: { ar: 'الرئيسية', en: 'Home' },
  navAbout: { ar: 'عن الوكالة', en: 'About' },
  navServices: { ar: 'الخدمات', en: 'Services' },
  navWork: { ar: 'الأعمال', en: 'Work' },
  navBranches: { ar: 'الفروع', en: 'Branches' },
  navContact: { ar: 'تواصل معنا', en: 'Contact' },
  navCta: { ar: 'ابدأ مشروعك', en: 'Start your project' },

  heroTitle: { ar: 'شركة تسويق متكاملة تفهم السوق المصري', en: 'Full-service marketing agency for the Egyptian market' },
  heroSubtitle: { ar: 'نخطط وننفذ ونقيس — بالمصري وبنتائج حقيقية', en: 'We plan, execute, and measure — in Egyptian, with real results' },
  heroPrimaryCta: { ar: 'ابدأ مشروعك معنا', en: 'Start your project with us' },
  heroSecondaryCta: { ar: 'احصل على استشارة مجانية', en: 'Get a free consultation' },
  heroWhatsAppLabel: { ar: 'تواصل معنا على واتساب', en: 'Chat with us on WhatsApp' },

  sectionServices: { ar: 'خدماتنا', en: 'Our services' },
  sectionBranches: { ar: 'فروعنا', en: 'Our branches' },
  sectionWork: { ar: 'أعمالنا', en: 'Our work' },
  sectionAbout: { ar: 'عن الوكالة', en: 'About us' },
  sectionContact: { ar: 'تواصل معنا', en: 'Contact us' },

  formNameLabel: { ar: 'الاسم الكامل', en: 'Full name' },
  formNamePlaceholder: { ar: 'أدخل اسمك الكامل', en: 'Enter your full name' },
  formCompanyLabel: { ar: 'اسم الشركة', en: 'Company name' },
  formCompanyPlaceholder: { ar: 'اسم شركتك أو علامتك التجارية', en: 'Your company or brand' },
  formEmailLabel: { ar: 'البريد الإلكتروني', en: 'Email' },
  formEmailPlaceholder: { ar: 'example@company.com', en: 'example@company.com' },
  formPhoneLabel: { ar: 'رقم الهاتف', en: 'Phone' },
  formPhonePlaceholder: { ar: '01012345678', en: '01012345678' },
  formBudgetLabel: { ar: 'الميزانية التقريبية', en: 'Approximate budget (EGP)' },
  formServiceLabel: { ar: 'الخدمة المطلوبة', en: 'Service of interest' },
  formMessageLabel: { ar: 'رسالتك', en: 'Your message' },
  formMessagePlaceholder: { ar: 'أخبرنا عن هدفك وحجم مشروعك', en: 'Tell us about your goal and project size' },
  formSubmitLabel: { ar: 'أرسل طلبك', en: 'Send request' },
  formErrorRequired: { ar: 'هذا الحقل مطلوب', en: 'This field is required' },
  formErrorEmail: { ar: 'يرجى إدخال بريد إلكتروني صالح', en: 'Please enter a valid email' },
  formErrorPhone: { ar: 'يرجى إدخال رقم هاتف مصري صالح', en: 'Please enter a valid Egyptian phone number' },
  formSuccessTitle: { ar: 'وصلنا طلبك', en: 'Request received' },
  formSuccessBody: { ar: 'سنرد عليك خلال يوم عمل واحد', en: 'We will reply within one business day' },

  footerTagline: { ar: 'وكالة تسويق متكاملة في القاهرة، نخدم السوق المصري والخليج', en: 'Full-service marketing agency in Cairo, serving Egypt and the GCC' },
  footerAddress: { ar: 'القاهرة، التجمع الخامس', en: 'New Cairo, 5th Settlement, Egypt' },
  footerHours: { ar: 'الأحد – الخميس: 10 ص – 6 م', en: 'Sun–Thu: 10:00 – 18:00' },
  footerEmail: { ar: 'info@midad.example', en: 'info@midad.example' },
  footerPhone: { ar: '+20227498958', en: '+20227498958' },
  footerWhatsApp: { ar: '+201103966774', en: '+201103966774' },
  footerCopyright: { ar: 'جميع الحقوق محفوظة لـ مِداد', en: '© Midad. All rights reserved.' },
  footerPrivacy: { ar: 'الخصوصية', en: 'Privacy' },
  footerTerms: { ar: 'الشروط والأحكام', en: 'Terms' },

  notFoundTitle: { ar: 'الصفحة غير موجودة', en: 'Page not found' },
  notFoundBody: { ar: 'لا نستطيع العثور على الصفحة التي تبحث عنها.', en: 'We could not find the page you are looking for.' },
  notFoundLink: { ar: 'العودة إلى الرئيسية', en: 'Return home' },

  breadcrumbHome: { ar: 'الرئيسية', en: 'Home' },
  breadcrumbServices: { ar: 'الخدمات', en: 'Services' },
  breadcrumbWork: { ar: 'الأعمال', en: 'Work' },
  breadcrumbBranches: { ar: 'الفروع', en: 'Branches' },
  breadcrumbAbout: { ar: 'عن الوكالة', en: 'About' },
  breadcrumbContact: { ar: 'تواصل معنا', en: 'Contact' },

  filterAll: { ar: 'الكل', en: 'All' },
  filterBranding: { ar: 'الهوية', en: 'Branding' },
  filterDigital: { ar: 'الرقمي', en: 'Digital' },
  filterMedia: { ar: 'الإعلان', en: 'Media' },
  filterContent: { ar: 'المحتوى', en: 'Content' },

  btnDetails: { ar: 'تفاصيل', en: 'Details' },
  btnReadMore: { ar: 'اقرأ المزيد', en: 'Read more' },
  btnContactUs: { ar: 'تواصل معنا', en: 'Contact us' },
  btnBookConsultation: { ar: 'احجز استشارة', en: 'Book consultation' },

  appUnderConstruction: { ar: 'قيد الإنشاء', en: 'Under construction' },

  errorFallbackTitle: { ar: 'حدث خطأ غير متوقع', en: 'An unexpected error occurred' },
  errorRetry: { ar: 'حاول مرة أخرى', en: 'Try again' },

  navOpenMenu: { ar: 'فتح القائمة', en: 'Open menu' },
  navCloseMenu: { ar: 'إغلاق القائمة', en: 'Close menu' },
  langSwitchToEnglish: { ar: 'التبديل إلى الإنجليزية', en: 'Switch to English' },
  langSwitchToArabic: { ar: 'التبديل إلى العربية', en: 'Switch to Arabic' },
  langLabelEn: { ar: 'EN', en: 'EN' },
  langLabelAr: { ar: 'عربي', en: 'عربي' },
  footerQuickLinks: { ar: 'روابط سريعة', en: 'Quick links' },
  footerCtaText: { ar: 'هل أنت مستعد لبدء مشروعك؟ تواصل معنا الآن.', en: 'Ready to start your project? Contact us today.' },
  formErrorMessageMin: { ar: 'يرجى كتابة رسالة لا تقل عن 10 أحرف', en: 'Please write at least 10 characters' },
  formSelectService: { ar: 'اختر الخدمة', en: 'Choose a service' },
  formWhatsappCta: { ar: 'أكمل عبر واتساب', en: 'Continue on WhatsApp' },
  branchMapLabel: { ar: 'عرض الموقع على الخريطة', en: 'View on map' },
  branchCallLabel: { ar: 'الاتصال', en: 'Call' },
  branchEmailLabel: { ar: 'إرسال بريد إلكتروني', en: 'Email' },
  branchWhatsappLabel: { ar: 'مراسلة على واتساب', en: 'Chat on WhatsApp' },
  imageFallbackAlt: { ar: 'صورة بديلة', en: 'Placeholder image' },
  packagePopularBadge: { ar: 'الأكثر طلباً', en: 'Most popular' },
  testimonialRating: { ar: 'تقييم', en: 'Rating' },
  testimonialSample: { ar: 'نموذج', en: 'Sample' },
  serviceDeliverablesLabel: { ar: 'مخرجات الخدمة', en: 'Deliverables' },
  waCallLabel: { ar: 'اتصل بنا', en: 'Call us' },
  pillarServicesLabel: { ar: 'خدمات', en: 'Services' },
  formSuccessReset: { ar: 'إرسال طلب آخر', en: 'Send another request' },

  whatsappPrefill: { ar: 'مرحبًا مِداد، أرغب في مناقشة مشروع تسويقي.', en: 'Hello Midad, I would like to discuss a marketing project.' },
  navMainLabel: { ar: 'القائمة الرئيسية', en: 'Main navigation' },
  formSelectBudget: { ar: 'اختر الميزانية', en: 'Choose a budget' },
  branchPrimaryLabel: { ar: 'المقر الرئيسي', en: 'Headquarters' },
  branchGccLabel: { ar: 'الخليج', en: 'GCC' },

  skipToContent: { ar: 'انتقل إلى المحتوى الرئيسي', en: 'Skip to main content' },
  homePillarsTitle: { ar: 'خمس ركائز لنجاح علامتك', en: 'Five pillars behind your brand’s success' },
  homePillarsSubtitle: { ar: 'من الهوية والفكرة إلى البيانات والقياس — فريق واحد يغطي الرحلة كلها.', en: 'From identity and ideas to data and measurement — one team covers the whole journey.' },
  homeServicesSubtitle: { ar: 'خدمات متكاملة مصممة للسوق المصري، قابلة للقياس والتطوير.', en: 'Integrated services built for the Egyptian market, measurable and improvable.' },
  btnAllServices: { ar: 'كل الخدمات', en: 'All services' },
  homeWorkSubtitle: { ar: 'نماذج من حملات أنجزناها لعلامات في السوق المصري والخليج.', en: 'A selection of campaigns we delivered for brands in Egypt and the GCC.' },
  btnAllWork: { ar: 'كل الأعمال', en: 'All work' },
  homeBranchesEgypt: { ar: 'فروعنا في مصر', en: 'Our branches in Egypt' },
  homeBranchesGcc: { ar: 'فروعنا في الخليج', en: 'Our branches in the GCC' },
  homePackagesTitle: { ar: 'باقات تناسب كل مرحلة', en: 'Packages for every stage' },
  homePackagesSubtitle: { ar: 'ابدأ بباقة واضحة، ثم طوّرها مع نمو عملك.', en: 'Start with a clear package, then grow it with your business.' },
  homeTestimonialsTitle: { ar: 'ماذا يقول عملاؤنا', en: 'What our clients say' },
  homeTestimonialsSubtitle: { ar: 'آراء شركاء تعاونا معهم في السوق المصري.', en: 'Feedback from partners we have worked with in the Egyptian market.' },
  homeFaqTitle: { ar: 'الأسئلة الشائعة', en: 'Frequently asked questions' },
  homeFaqSubtitle: { ar: 'إجابات سريعة عن أكثر ما يسأل عنه عملاؤنا.', en: 'Quick answers to the questions we hear most.' },
  homeCtaTitle: { ar: 'لنبدأ مشروعك اليوم', en: 'Let’s start your project today' },
  homeCtaBody: { ar: 'أخبرنا بهدفك، وسنضع لك خطة واضحة بالسوق المصري.', en: 'Tell us your goal and we will build you a clear plan for the Egyptian market.' },

  detailPillarLabel: { ar: 'الركيزة', en: 'Pillar' },
  detailKpiLabel: { ar: 'مؤشر الأداء', en: 'Key performance indicator' },
  detailPriceBandTitle: { ar: 'السعر التقديري', en: 'Indicative pricing' },
  detailRelatedTitle: { ar: 'خدمات ذات صلة', en: 'Related services' },
  detailCtaTitle: { ar: 'جاهز للبدء؟', en: 'Ready to start?' },
  detailCtaBody: { ar: 'تواصل معنا لمناقشة مشروعك والخطوة التالية.', en: 'Contact us to discuss your project and the next step.' },
  servicesIntroSubtitle: { ar: 'ستة عشر خدمة تغطي الهوية والرقمي والأداء والمحتوى والبحث.', en: 'Sixteen services across brand, digital, performance, content and research.' },
  branchesIntroSubtitle: { ar: 'ثمانية فروع تخدم السوق المصري والخليج، مع فريق قريب منك.', en: 'Eight branches serving Egypt and the GCC, with a team close to you.' },
  branchMobileLabel: { ar: 'الجوال', en: 'Mobile' },
  branchHoursLabel: { ar: 'مواعيد العمل', en: 'Opening hours' },
  branchCoverageLabel: { ar: 'التغطية', en: 'Coverage' },
  workIntroSubtitle: { ar: 'حملات ومشروعات أنجزناها مع علامات في مصر والخليج.', en: 'Campaigns and projects delivered for brands in Egypt and the GCC.' },
  filterSectorsLabel: { ar: 'تصفية الأعمال حسب القطاع', en: 'Filter work by sector' },
  caseClientLabel: { ar: 'العميل', en: 'Client' },
  caseSectorLabel: { ar: 'القطاع', en: 'Sector' },
  workChallengeTitle: { ar: 'التحدي', en: 'Challenge' },
  workSolutionTitle: { ar: 'الحل', en: 'Solution' },
  workResultTitle: { ar: 'النتيجة', en: 'Result' },
  workMetricTitle: { ar: 'الأثر', en: 'Impact' },
  workNextTitle: { ar: 'الدراسة التالية', en: 'Next case study' },
  aboutStoryTitle: { ar: 'قصتنا', en: 'Our story' },
  aboutValuesTitle: { ar: 'قيمنا', en: 'Our values' },
  aboutTeamTitle: { ar: 'فريقنا', en: 'Our team' },
  aboutValue1Title: { ar: 'فهم السوق أولاً', en: 'Understand the market first' },
  aboutValue1Body: { ar: 'نبدأ بالبحث والبيانات قبل أي فكرة إبداعية.', en: 'We start with research and data before any creative idea.' },
  aboutValue2Title: { ar: 'الوضوح في كل خطوة', en: 'Clarity at every step' },
  aboutValue2Body: { ar: 'خطط وتقارير مفهومة، بلا مصطلحات تضيع الوقت.', en: 'Clear plans and reports, without jargon that wastes time.' },
  aboutValue3Title: { ar: 'القياس بالأرقام', en: 'Measure by the numbers' },
  aboutValue3Body: { ar: 'كل حملة لها مؤشرات نتابعها أسبوعياً.', en: 'Every campaign has indicators we follow weekly.' },
  aboutValue4Title: { ar: 'شريك لا مورد', en: 'A partner, not a vendor' },
  aboutValue4Body: { ar: 'نعمل مع عملائنا كفريق واحد حتى النتيجة.', en: 'We work with clients as one team until the result is delivered.' },
  aboutReachTitle: { ar: 'حضور قريب منك', en: 'A presence close to you' },
  aboutReachBody: { ar: 'فروع في القاهرة والإسكندرية والمنصورة وأسيوط والخليج.', en: 'Branches in Cairo, Alexandria, Mansoura, Assiut and the GCC.' },
  contactFormTitle: { ar: 'أرسل لنا تفاصيل مشروعك', en: 'Tell us about your project' },
  contactQuickPickTitle: { ar: 'تواصل مع أقرب فرع', en: 'Contact your nearest branch' },
  contactWhatsappTitle: { ar: 'أو راسلنا مباشرة على واتساب', en: 'Or message us directly on WhatsApp' },
  notFoundServices: { ar: 'تصفح الخدمات', en: 'Browse services' },

  seoHomeTitle: { ar: 'الرئيسية', en: 'Home' },
  seoHomeDescription: { ar: 'الوصول إلى أفضل وكالة تسويق متكاملة في مصر عبر الأقسام الرئيسية.', en: "Explore Egypt's full-service marketing agency across our main sections." },
  seoServicesTitle: { ar: 'خدماتنا', en: 'Services' },
  seoServicesDescription: { ar: 'ست عشرة خدمات تغطي الهوية، الرقمي، الأداء، المحتوى، والبحث.', en: 'Sixteen services covering brand, digital, performance, content and research.' },
  seoBranchesTitle: { ar: 'فروعنا', en: 'Branches' },
  seoBranchesDescription: { ar: 'ثمانية فروع تخدم السوق المصري والخليج، مع فريق قريب منك.', en: 'Eight branches serving Egypt and the GCC, with a team close to you.' },
  seoWorkTitle: { ar: 'أعمالنا', en: 'Work' },
  seoWorkDescription: { ar: 'حملات ومشروعات أنجزناها مع علامات في مصر والخليج.', en: 'Campaigns and projects delivered for brands in Egypt and the GCC.' },
  seoAboutTitle: { ar: 'من نحن', en: 'About' },
  seoAboutDescription: { ar: 'قصتنا، قيمنا، فريقنا، ووجهتنا.', en: 'Our story, values, team and positioning.' },
  seoContactTitle: { ar: 'اتصل بنا', en: 'Contact' },
  seoContactDescription: { ar: 'أرسل لنا تفاصيل مشروعك أو تواصل مع أقرب فرع.', en: 'Send us your project details or contact the nearest branch.' },
}
