export type ProjectCategory = 'all' | 'law' | 'landing' | 'portfolio';

export interface WorkScreen {
  id: string;
  src: string;
  alt: string;
  title: string;
  projectTitle: string;
  client: string;
  year: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  screenType: string;
  summary: string;
  highlights: string[];
  accentHex: string;
}

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  englishSubtitle: string;
  description: string;
  deliverables: string[];
}

export type MotionModeId =
  | 'carousels'
  | 'rings'
  | 'grids'
  | 'rolls'
  | 'fields'
  | 'reveals'
  | 'trails';

export interface MotionMode {
  id: MotionModeId;
  labelAr: string;
  labelEn: string;
  caption: string;
}

export const WORK_SCREENS: WorkScreen[] = [
  {
    id: 'mohammed-hero',
    src: '/assets/aistudio/IMG_9020_8acaaeb6.jpeg',
    alt: 'تصميم الواجهة الرئيسية لموقع مكتب محمد للمحاماة والاستشارات القانونية',
    title: 'الواجهة الرئيسية والهوية القانونية',
    projectTitle: 'مكتب محمد للمحاماة',
    client: 'مكتب محمد للمحاماة والاستشارات القانونية',
    year: '2026',
    category: 'law',
    categoryLabel: 'مواقع شركات ومكاتب',
    screenType: 'صفحة هبوط رئيسية',
    summary:
      'واجهة رسمية راسخة بلون زمردي عميق وتفاصيل ذهبية هادئة، تبرز الترخيص الرسمي وتوجه الزائر مباشرة لحجز الاستشارة القانونية.',
    highlights: [
      'بنية بصرية متوازنة تبرز الثقة والهيبة من اللحظة الأولى',
      'دعوة واضحة ومباشرة لاتخاذ إجراء حجز الاستشارة',
      'تجاوب كامل مع شاشات الجوال وسطح المكتب',
    ],
    accentHex: '#134e38',
  },
  {
    id: 'mohammed-contact',
    src: '/assets/aistudio/IMG_9021_b3ef48a8.jpeg',
    alt: 'صفحة التواصل وحجز الاستشارة السرية لمكتب محمد للمحاماة',
    title: 'صفحة التواصل وحجز الاستشارة',
    projectTitle: 'مكتب محمد للمحاماة',
    client: 'مكتب محمد للمحاماة والاستشارات القانونية',
    year: '2026',
    category: 'landing',
    categoryLabel: 'صفحات هبوط وتواصل',
    screenType: 'نموذج تواصل وبيانات المكتب',
    summary:
      'تنسيق هادئ ومريح لقراءة بيانات التواصل المباشر، الموقع الجغرافي، وساعات العمل مع تأكيد صريح على سرية البيانات والرد خلال 24 ساعة.',
    highlights: [
      'ترتيب معلوماتي واضح للمقر وساعات العمل والهاتف والبريد',
      'رسالة خصوصية واضحة ترفع معدل ثقة العميل قبل الإرسال',
      'فواصل دقيقة تحافظ على أناقة المساحة الفارغة',
    ],
    accentHex: '#134e38',
  },
  {
    id: 'saleh-hero',
    src: '/assets/aistudio/IMG_9022_90383351.jpeg',
    alt: 'تصميم الواجهة الرئيسية لموقع مكتب صالح للمحاماة بطابع فاخر',
    title: 'الواجهة الافتتاحية الفاخرة',
    projectTitle: 'مكتب صالح للمحاماة',
    client: 'مكتب صالح للمحاماة',
    year: '2026',
    category: 'law',
    categoryLabel: 'مواقع شركات ومكاتب',
    screenType: 'صفحة رئيسية وتحويل',
    summary:
      'تصميم داكن فخم بدرجات البرونزي الدافئ، يجمع بين عنوان عربي مؤثر وأرقام الخبرة والإنجازات (+1450) لتحفيز قرار التواصل.',
    highlights: [
      'تباين عالٍ يضمن وضوح العناوين والأزرار في جميع الإضاءات',
      'ربط مباشر بين الرسالة التسويقية وأرقام المصداقية',
      'مسار مزدوج لحجز الاستشارة أو استكشاف الفريق القانوني',
    ],
    accentHex: '#8d6241',
  },
  {
    id: 'saleh-team',
    src: '/assets/aistudio/IMG_9023_c1863780.jpeg',
    alt: 'قسم فريق المحامين والخبرات مع فلاتر تفاعلية لمكتب صالح للمحاماة',
    title: 'قسم فريق المحامين والخبرات',
    projectTitle: 'مكتب صالح للمحاماة',
    client: 'مكتب صالح للمحاماة',
    year: '2026',
    category: 'law',
    categoryLabel: 'مواقع شركات ومكاتب',
    screenType: 'دليل فريق وفلاتر تفاعلية',
    summary:
      'عرض منظم للكفاءات القانونية مع أزرار تصفية سريعة حسب التخصص (الشركاء المؤسسون، القانون التجاري والتحكيم، التقاضي والجنائي).',
    highlights: [
      'فلاتر تفاعلية سريعة الاستجابة لسهولة الوصول للمستشار المناسب',
      'بطاقات متناسقة تبرز سنوات الخبرة والمسمى التخصصي',
      'حفاظ بصري دقيق على وحدة الهوية الداكنة البرونزية',
    ],
    accentHex: '#8d6241',
  },
  {
    id: 'saleh-process',
    src: '/assets/aistudio/IMG_9024_561f8e1c.jpeg',
    alt: 'صفحة مسار الاستشارة القانونية المكون من ثلاث خطوات لمكتب صالح للمحاماة',
    title: 'مسار الاستشارة في 3 خطوات',
    projectTitle: 'مكتب صالح للمحاماة',
    client: 'مكتب صالح للمحاماة',
    year: '2026',
    category: 'landing',
    categoryLabel: 'صفحات هبوط وتواصل',
    screenType: 'قسم شرح آلية العمل',
    summary:
      'تبسيط رحلة العميل من لحظة طلب الموعد حتى استلام خطة العمل القانونية عبر ثلاث مراحل مرقمة وواضحة تزيد من وضوح القرار.',
    highlights: [
      'تسلسل بصري مرقم يقلل التردد قبل حجز الاستشارة',
      'إبراز بند الالتزام بالسرية المهنية أسفل المسار مباشرة',
      'قابلية قراءة مريحة على شاشات الجوال الطولية',
    ],
    accentHex: '#8d6241',
  },
  {
    id: 'reema-hero-v1',
    src: '/assets/aistudio/IMG_9025_ff29e7ed.jpeg',
    alt: 'تصميم الواجهة التعريفية الأولى لموقع ريما الشخصي',
    title: 'الواجهة التعريفية السابقة',
    projectTitle: 'بورتفوليو ريما — الإصدار الأول',
    client: 'مشروع شخصي — Reema',
    year: '2026',
    category: 'portfolio',
    categoryLabel: 'بورتفوليو وهوية شخصية',
    screenType: 'صفحة تعريفية رئيسية',
    summary:
      'واجهة شخصية حيوية تقدم ريما بأسلوب ودي وواضح كمصممة ومطورة مواقع متخصصة في صفحات الهبوط السريعة وتحسين التحويل.',
    highlights: [
      'دمج جريء بين التدرجات الدافئة والشخصية البصرية المرحة',
      'زر أساسي بارز لطلب المشروع ورابط سريع لتصفح الأعمال',
      'شريط معاينة مسبق للمشاريع أسفل الواجهة لرفع التفاعل',
    ],
    accentHex: '#128594',
  },
  {
    id: 'reema-archive-v1',
    src: '/assets/aistudio/IMG_9026_9ba26fd6.jpeg',
    alt: 'صفحة ملف الأعمال والتصنيفات في موقع ريما الشخصي',
    title: 'صفحة أرشيف الأعمال والفلاتر',
    projectTitle: 'بورتفوليو ريما — الإصدار الأول',
    client: 'مشروع شخصي — Reema',
    year: '2026',
    category: 'portfolio',
    categoryLabel: 'بورتفوليو وهوية شخصية',
    screenType: 'معرض مشاريع مرقم',
    summary:
      'تنسيق تحريري مرقم للمشاريع بألوان البرقوق العميق والأصفر الفستقي الهادئ، مع تصنيفات لتصميم المواقع وتطويرها وصفحات الهبوط وتحسين الأداء.',
    highlights: [
      'ترقيم تحريري كبير يمنح كل مشروع حضوراً مستقلاً وواضحاً',
      'تصنيفات سريعة للوصول الفوري إلى نوع الخدمة المطلوب',
      'أزرار مزدوجة لزيارة الموقع الفعلي أو معاينة تفاصيل المشروع',
    ],
    accentHex: '#66023c',
  },
];

export const CATEGORY_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'landing', label: 'صفحات هبوط وتواصل' },
  { id: 'law', label: 'مواقع شركات ومكاتب' },
  { id: 'portfolio', label: 'بورتفوليو وهوية شخصية' },
];

export const MOTION_MODES: MotionMode[] = [
  {
    id: 'carousels',
    labelAr: 'الدوارات',
    labelEn: 'Carousels',
    caption: 'منصة دوارة ثلاثية الأبعاد تستعرض جميع الشاشات بعمق سلس ودقة عالية.',
  },
  {
    id: 'rings',
    labelAr: 'الحلقات',
    labelEn: 'Rings',
    caption: 'حلقة مدارية مائلة تدور بهدوء وتبرز التناسق البصري بين المشاريع.',
  },
  {
    id: 'grids',
    labelAr: 'الشبكات',
    labelEn: 'Grids',
    caption: 'شبكة عرض متدرجة تمنح كل تصميم زاوية رؤية مستقلة مع تكبير فوري.',
  },
  {
    id: 'rolls',
    labelAr: 'اللفائف',
    labelEn: 'Rolls',
    caption: 'شريط عرض أسطواني متحرك يعرض تسلسل الواجهات بانسيابية سينمائية.',
  },
  {
    id: 'fields',
    labelAr: 'الحقول',
    labelEn: 'Fields',
    caption: 'حقل مكاني حر يتفاعل مع حركة المؤشر لمنحك استكشافاً ثلاثي الأبعاد.',
  },
  {
    id: 'reveals',
    labelAr: 'الكشوفات',
    labelEn: 'Reveals',
    caption: 'كشف تدريجي بأسلوب المجلات التحريرية يركز على تفاصيل كل شاشة بدقة.',
  },
  {
    id: 'trails',
    labelAr: 'المسارات',
    labelEn: 'Trails',
    caption: 'حرّك مؤشر الفأرة أو إصبعك داخل المسرح لتتتابع صور الأعمال خلف حركتك.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    id: 'landing-pages',
    title: 'صفحات الهبوط عالية التحويل',
    englishSubtitle: 'Landing Pages',
    description:
      'تصميم وبناء صفحات هبوط سريعة ومقنعة تركز على رسالة واحدة واضحة وتقود الزائر بثقة نحو التسجيل أو الطلب أو حجز الاستشارة.',
    deliverables: ['هيكلة المحتوى التسويقي', 'تصميم متجاوب للجوال أولاً', 'تحسين سرعة التحميل', 'ربط نماذج التواصل'],
  },
  {
    number: '02',
    id: 'web-design-dev',
    title: 'تصميم وتطوير المواقع المتكاملة',
    englishSubtitle: 'Web Design & Development',
    description:
      'مواقع احترافية للشركات والمكاتب الاستشارية والخدمات، تعكس موثوقية العلامة التجارية وتقدم تجربة تصفح سلسة وواضحة.',
    deliverables: ['واجهات عربية RTL متقنة', 'صفحات خدمات وفريق وتواصل', 'بنية برمجية حديثة ونظيفة', 'دعم SEO أساسي'],
  },
  {
    number: '03',
    id: 'optimization',
    title: 'تحسين المواقع القائمة والأداء',
    englishSubtitle: 'Performance & UX Optimization',
    description:
      'إعادة تطوير وتحسين المواقع الحالية لمعالجة بطء التحميل، ضعف الوضوح البصري، أو انخفاض التفاعل والتحويل على شاشات الجوال.',
    deliverables: ['رفع سرعة التصفح والاستجابة', 'إصلاح التباين وتجربة القراءة', 'تحسين تدفق الأزرار والنماذج', 'مراجعة التوافق عبر الأجهزة'],
  },
  {
    number: '04',
    id: 'portfolio-sites',
    title: 'مواقع البورتفوليو والهوية الشخصية',
    englishSubtitle: 'Creative Portfolios',
    description:
      'معارض أعمال مبتكرة وتفاعلية تبرز المشاريع بجودة عالية وحركات مدروسة تجعل علامتك الشخصية عالقة في ذاكرة الزوار.',
    deliverables: ['عرض بصري وتفاعلي للأعمال', 'معاينة مكبرة عالية الدقة', 'تخصيص الألوان والخطوط', 'تجربة تقديم مميزة'],
  },
  {
    number: '05',
    id: 'ui-motion',
    title: 'تصميم واجهات وتجارب تفاعلية',
    englishSubtitle: 'UI/UX & Kinetic Motion',
    description:
      'تحويل الأفكار إلى واجهات حية بحركات فيزيائية لطيفة وانتقالات متزنة تضيف متعة للاستكشاف دون المساس بالوضوح أو السرعة.',
    deliverables: ['نماذج تفاعلية قبل التطوير', 'حركات سلسة تحترم أداء الجهاز', 'نظام ألوان وخطوط متناسق', 'ملفات جاهزة للتنفيذ'],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'فهم الهدف والجمهور',
    description: 'نحدد الرسالة الأساسية، نوع الزوار، والإجراء الأهم الذي نريد تحقيقه من الموقع أو صفحة الهبوط.',
  },
  {
    step: '02',
    title: 'التصميم والتجربة التفاعلية',
    description: 'نصوغ الهوية البصرية، الألوان، تسلسل الأقسام، والحركات المميزة مع معاينة دقيقة على الجوال وسطح المكتب.',
  },
  {
    step: '03',
    title: 'التطوير السريع والتسليم',
    description: 'نبني الموقع بكود نظيف وسريع، نختبر جودة الصور والتجاوب، ثم نسلّم تجربة جاهزة للإطلاق الفوري.',
  },
];

export const CONTACT_EMAIL = 'imreema44@gmail.com';
