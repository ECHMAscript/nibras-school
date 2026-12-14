// All words, links and photos for the home page live here, in English and Arabic.

export type Lang = 'en' | 'ar'
export type Text = Record<Lang, string>

// Photos are served from the school's current website. Move them into the project
// before that website is switched off.
const SCHOOL = 'https://www.nibrasimansch.com'
const PHOTOS: string = import.meta.env.VITE_PHOTO_BASE ?? `${SCHOOL}/uploads`
const gallery = (file: string) => `${PHOTOS}/gallery/${file}.jpg`
const post = (file: string) => `${PHOTOS}/posts/${file}.jpg`

export const links = {
  register: `${SCHOOL}/register`,
  curriculum: `${SCHOOL}/module/curriculum`,
  documents: `${SCHOOL}/details/required-documents`,
  portal: 'http://nibrasimansch.net/',
  facebook: 'https://www.facebook.com/nibrasalimanschool',
  instagram: 'https://instagram.com/nibrasaliman/',
  youtube: 'https://www.youtube.com/channel/UCy_r11gd3YhzYUjXNyc5Ssg',
  map: 'https://www.google.com/maps/search/?api=1&query=Nibras+Al+Iman+Private+School+Sharjah',
}

export const contact = {
  phones: ['06-562 7288', '050-506 7954', '056-621 4483'],
  email: 'nibras.aliman@hotmail.com',
}

// The gallery is its own page, so links change with the page being read.
export const isGalleryPage = document.documentElement.dataset.page === 'gallery'
const home = isGalleryPage ? '../' : ''
export const homeHref = home || '#main'
export const galleryHref = isGalleryPage ? '#main' : 'gallery/'
export const sectionHref = (id: string) => (id === 'gallery' ? galleryHref : id === 'contact' ? '#contact' : `${home}#${id}`)

export const nav: { id: string; label: Text }[] = [
  { id: 'about', label: { en: 'About', ar: 'عن المدرسة' } },
  { id: 'values', label: { en: 'Our values', ar: 'قيمنا' } },
  { id: 'videos', label: { en: 'Videos', ar: 'الفيديو' } },
  { id: 'gallery', label: { en: 'Gallery', ar: 'معرض الصور' } },
  { id: 'admissions', label: { en: 'Admissions', ar: 'القبول' } },
  { id: 'contact', label: { en: 'Contact', ar: 'تواصل معنا' } },
]

export const ui = {
  skip: { en: 'Skip to content', ar: 'انتقل إلى المحتوى' },
  home: { en: 'Nibras Al-Iman home', ar: 'الصفحة الرئيسية' },
  menu: { en: 'Menu', ar: 'القائمة' },
  close: { en: 'Close', ar: 'إغلاق' },
  portal: { en: 'Parent portal', ar: 'بوابة أولياء الأمور' },
  apply: { en: 'Apply', ar: 'سجّل' },
  visit: { en: 'Visit', ar: 'زرنا' },
  applyNow: { en: 'Apply now', ar: 'سجّل الآن' },
  visitSchool: { en: 'Visit our school', ar: 'زر مدرستنا' },
  highlights: { en: 'School highlights', ar: 'أبرز اللحظات' },
  slide: { en: 'Show slide', ar: 'اعرض الشريحة' },
  next: { en: 'Next', ar: 'التالي' },
  previous: { en: 'Previous', ar: 'السابق' },
  opens: { en: 'Open photo', ar: 'افتح الصورة' },
} satisfies Record<string, Text>

export const school: Text = {
  en: 'Nibras Al-Iman Private School',
  ar: 'مدرسة نبراس الإيمان الخاصة',
}

export interface Slide {
  title: Text
  body: Text
  image: string
  alt: Text
  focus: string
}

export const slides: Slide[] = [
  {
    title: { en: 'Education with values for a global future', ar: 'تعليم بالقيم لمستقبل عالمي' },
    body: {
      en: 'An American-curriculum school in Al Azra, Sharjah, nurturing knowledgeable and ethical learners in the spirit of the UAE.',
      ar: 'مدرسة بمنهاج أمريكي في العزرة بالشارقة، تُنشئ متعلمين ذوي علم وخُلق بروح الإمارات.',
    },
    image: gallery('1c0137a9edf67d5f55cafd91e7486151'),
    alt: { en: 'Young students holding Ramadan lanterns in the school courtyard', ar: 'أطفال يحملون فوانيس رمضان في ساحة المدرسة' },
    focus: '50% 4%',
  },
  {
    title: { en: 'Proud of our Emirates, educating for tomorrow', ar: 'فخورون بإماراتنا، نعلّم لأجل الغد' },
    body: {
      en: 'On Flag Day and National Day our courtyard fills with poetry, traditional dress and love for the Union.',
      ar: 'في يوم العلم واليوم الوطني تمتلئ ساحة مدرستنا بالشعر والزي التراثي وحب الاتحاد.',
    },
    image: 'https://i.ytimg.com/vi/KVaNW7RfDNA/maxresdefault.jpg',
    alt: { en: 'Students in Emirati dress carrying the UAE flag on National Day', ar: 'طلاب بالزي الإماراتي يحملون علم الدولة في اليوم الوطني' },
    focus: '50% 30%',
  },
  {
    title: { en: 'Faith and knowledge, side by side', ar: 'الإيمان والعلم جنبًا إلى جنب' },
    body: {
      en: 'Each year we honour the students who take part in our Holy Quran competition.',
      ar: 'نكرّم كل عام طلابنا المشاركين في مسابقة القرآن الكريم.',
    },
    image: gallery('d0cf64627456acf907d5d763f9cc023d'),
    alt: { en: 'Students on stage at the Holy Quran competition ceremony', ar: 'طالبات على المسرح في حفل مسابقة القرآن الكريم' },
    focus: '50% 40%',
  },
  {
    title: { en: 'Rooted in heritage, sailing ahead', ar: 'جذورنا تراث، ووجهتنا المستقبل' },
    body: {
      en: 'On their trip to Sharjah Aquarium, our kindergarten children stood beside the wooden dhows that once carried this coast to the world.',
      ar: 'في رحلتهم إلى مربى الشارقة للأحياء المائية، وقف أطفال الروضة بجانب السفن الخشبية التي حملت أهل هذا الساحل إلى العالم.',
    },
    image: gallery('5cea10a6fdff4a2ff5c4157b34259432'),
    alt: { en: 'Kindergarten children in front of a traditional wooden dhow', ar: 'أطفال الروضة أمام سفينة خشبية تقليدية' },
    focus: '50% 78%',
  },
]

export const about = {
  visionTitle: { en: 'Our Vision', ar: 'رؤيتنا' },
  vision: {
    en: 'Innovative education for a knowledge, pioneering, and global society.',
    ar: 'تعليم ابتكاري لمجتمع معرفي ريادي عالمي.',
  },
  missionTitle: { en: 'Our Mission', ar: 'رسالتنا' },
  mission: {
    en: 'Develop an innovative education system for a knowledge and global competitive society, that includes all age groups to meet future labor market demand, by ensuring quality of the ministry of education outputs, and provision of best services for internal and external customers.',
    ar: 'بناء وإدارة نظام تعليمي ابتكاري لمجتمع معرفي ذي تنافسية عالمية، يشمل كافة المراحل العمرية ويلبي احتياجات سوق العمل المستقبلية، وذلك من خلال ضمان جودة مخرجات وزارة التربية والتعليم، وتقديم خدمات متميزة للمتعاملين الداخليين والخارجيين.',
  },
} satisfies Record<string, Text>

export type IconName = 'citizenship' | 'islam' | 'commitment' | 'contribution' | 'education' | 'innovation'

export const valuesIntro = {
  title: { en: 'Our Core Values', ar: 'قيمنا الأساسية' },
} satisfies Record<string, Text>

export const values: { icon: IconName; title: Text; body: Text }[] = [
  {
    icon: 'citizenship',
    title: { en: 'Citizenship and Responsibility', ar: 'المواطنة والمسؤولية' },
    body: { en: 'Strengthening national identity and social responsibility.', ar: 'تعزيز الهوية الوطنية والمسؤولية المجتمعية.' },
  },
  {
    icon: 'islam',
    title: { en: 'Principles and Values of Islam', ar: 'مبادئ وقيم الإسلام' },
    body: { en: 'Reinforcing the human values of dialogue, tolerance, moderation, peace and volunteerism.', ar: 'ترسيخ القيم الإنسانية في الحوار والتسامح والوسطية والسلام والتطوع.' },
  },
  {
    icon: 'commitment',
    title: { en: 'Commitment and Transparency', ar: 'الالتزام والشفافية' },
    body: { en: 'Commitment to professionalism and transparency in performance.', ar: 'الالتزام بالمهنية والشفافية في الأداء.' },
  },
  {
    icon: 'contribution',
    title: { en: 'Contribution and Accountability', ar: 'المشاركة والمساءلة' },
    body: { en: 'Partnering with society in education while being accountable for the performance of our students.', ar: 'الشراكة مع المجتمع في العملية التعليمية مع تحمّل المسؤولية عن أداء الطلبة.' },
  },
  {
    icon: 'education',
    title: { en: 'Right to Education for All', ar: 'الحق في التعليم للجميع' },
    body: { en: 'Equality of opportunity for everyone in our society.', ar: 'تكافؤ الفرص لجميع فئات المجتمع.' },
  },
  {
    icon: 'innovation',
    title: { en: 'Quality and Innovation', ar: 'الجودة والابتكار' },
    body: { en: 'Preparing people who contribute to sustainable development and compete globally.', ar: 'إعداد كوادر بشرية تسهم بفاعلية في التنمية المستدامة وتنافس عالميًا.' },
  },
]

export const features: { title: Text; image: string; focus: string; href: string }[] = [
  { title: { en: 'Academic Excellence', ar: 'التميز الأكاديمي' }, image: post('425a2480b0d484e262f373a9fd3466ec'), focus: '50% 25%', href: links.curriculum },
  { title: { en: 'UAE Identity and Values', ar: 'الهوية والقيم الإماراتية' }, image: gallery('73f8ed741818b01c3643c790bc59a1a8'), focus: '50% 55%', href: '#videos' },
  { title: { en: 'Innovation and Skills', ar: 'الابتكار والمهارات' }, image: post('97f6e40fcaa9c24a233f712ede18714c'), focus: '50% 30%', href: galleryHref },
]

export const galleryIntro = {
  title: { en: 'School Life', ar: 'الحياة المدرسية' },
  body: {
    en: 'Turn the dial to explore a year at Nibras, from Ramadan mornings to the science lab.',
    ar: 'أدر القرص لتستكشف عامًا في نبراس، من صباحات رمضان إلى مختبر العلوم.',
  },
  open: { en: 'Open the full gallery', ar: 'افتح المعرض كاملًا' },
} satisfies Record<string, Text>

export type Topic = 'celebrations' | 'faith' | 'learning' | 'trips'

export const topics: { id: Topic | 'all'; label: Text }[] = [
  { id: 'all', label: { en: 'All photos', ar: 'كل الصور' } },
  { id: 'celebrations', label: { en: 'Celebrations', ar: 'الاحتفالات' } },
  { id: 'faith', label: { en: 'Faith', ar: 'الإيمان' } },
  { id: 'learning', label: { en: 'Learning', ar: 'التعلّم' } },
  { id: 'trips', label: { en: 'Trips', ar: 'الرحلات' } },
]

export interface PhotoItem {
  src: string
  caption: Text
  topic: Topic
  focus?: string
  /** How much of the gallery grid it fills. */
  size?: 'wide' | 'tall' | 'big'
  /** Shown on the home page dial. Exactly eight photos carry this. */
  dial?: boolean
}

export const photos: PhotoItem[] = [
  { src: gallery('e3978992b575df33674648573d4ed9bb'), caption: { en: 'Ramadan at school', ar: 'رمضان في المدرسة' }, topic: 'faith', focus: '50% 25%', size: 'tall', dial: true },
  { src: gallery('5bdde7cab0742834677c6af9a5289f93'), caption: { en: 'Global Day 2025', ar: 'اليوم العالمي 2025' }, topic: 'celebrations', focus: '50% 50%', size: 'wide', dial: true },
  { src: post('425a2480b0d484e262f373a9fd3466ec'), caption: { en: 'Science experiments', ar: 'تجارب العلوم' }, topic: 'learning', focus: '55% 30%', dial: true },
  { src: gallery('5cea10a6fdff4a2ff5c4157b34259432'), caption: { en: 'Beside a wooden dhow', ar: 'بجانب سفينة خشبية' }, topic: 'trips', focus: '50% 65%', size: 'big', dial: true },
  { src: gallery('d0cf64627456acf907d5d763f9cc023d'), caption: { en: 'Holy Quran competition ceremony', ar: 'حفل مسابقة القرآن الكريم' }, topic: 'faith', focus: '62% 50%', size: 'wide', dial: true },
  { src: gallery('7c1ee1d560644dbc7ae981c5737c19b0'), caption: { en: 'Inside a giant bubble', ar: 'داخل فقاعة عملاقة' }, topic: 'trips', focus: '50% 45%', size: 'tall', dial: true },
  { src: post('97f6e40fcaa9c24a233f712ede18714c'), caption: { en: 'Our Green City model', ar: 'نموذج مدينتنا الخضراء' }, topic: 'learning', focus: '55% 35%', size: 'wide', dial: true },
  { src: post('e4ff4d4259d6fcfb0cd765f4c506af4d'), caption: { en: 'KG2 graduation', ar: 'تخريج الروضة الثانية' }, topic: 'celebrations', focus: '55% 60%', dial: true },
  { src: gallery('a66a96dd87845108619187be6390ca80'), caption: { en: 'Ramadan morning in the courtyard', ar: 'صباح رمضاني في الساحة' }, topic: 'faith', focus: '50% 40%' },
  { src: gallery('9d1c63f1530d20cd52ddade12133f55f'), caption: { en: 'Dressed for Ramadan', ar: 'بأزياء رمضان' }, topic: 'faith', focus: '50% 60%', size: 'wide' },
  { src: gallery('f3063f1bc6b45bb42792edc861f9655f'), caption: { en: 'Sharjah Aquarium', ar: 'مربى الشارقة للأحياء المائية' }, topic: 'trips', focus: '50% 75%' },
  { src: gallery('2a5536363e6ba2ecac80966549fee3ed'), caption: { en: 'Carrying the lantern', ar: 'حاملة الفانوس' }, topic: 'faith', focus: '50% 40%', size: 'tall' },
  { src: gallery('73f8ed741818b01c3643c790bc59a1a8'), caption: { en: 'Learning our heritage', ar: 'نتعلّم تراثنا' }, topic: 'trips', focus: '50% 55%' },
  { src: gallery('f4745bd02d622b5a7c9b6d64d57f5632'), caption: { en: 'Friends on Global Day', ar: 'صديقات في اليوم العالمي' }, topic: 'celebrations', focus: '50% 40%' },
  { src: gallery('1b4b4131d01ffd6839b39160336e90f0'), caption: { en: 'Together in the courtyard', ar: 'معًا في ساحة المدرسة' }, topic: 'celebrations', focus: '50% 60%', size: 'wide' },
  { src: gallery('ac5d22eb859834ee369de86e2cfad52f'), caption: { en: 'Quran competition students', ar: 'طلاب مسابقة القرآن الكريم' }, topic: 'faith', focus: '50% 55%' },
  { src: gallery('bef516ed70b123b9cd9e7edc5759b976'), caption: { en: 'Tracing the old sea routes', ar: 'نتتبع طرق البحر القديمة' }, topic: 'trips', focus: '50% 60%' },
  { src: gallery('0891c224b1e217bda80cb1f1895d4534'), caption: { en: 'Certificates for our stars', ar: 'شهادات لنجومنا' }, topic: 'celebrations', focus: '50% 60%', size: 'wide' },
]

export const galleryPage = {
  title: { en: 'Gallery', ar: 'معرض نبراس' },
  body: {
    en: 'Our celebrations, classrooms and trips around the Emirates, in films and photographs.',
    ar: 'احتفالاتنا وفصولنا ورحلاتنا في أنحاء الإمارات، بالفيديو والصور.',
  },
  watch: { en: 'Watch the videos', ar: 'شاهد الفيديو' },
  browse: { en: 'Browse the photos', ar: 'تصفح الصور' },
  photos: { en: 'Photographs', ar: 'الصور' },
  filter: { en: 'Filter photos', ar: 'تصفية الصور' },
  inviteTitle: { en: 'Come and see for yourself', ar: 'تعالوا وشاهدوا بأنفسكم' },
  inviteBody: { en: 'The best view of Nibras is from inside it.', ar: 'أجمل مشهد لنبراس هو من داخلها.' },
} satisfies Record<string, Text>

export const videoIntro = {
  title: { en: 'A Vibrant School Life', ar: 'حياة مدرسية نابضة' },
  kind: { en: 'School celebrations', ar: 'احتفالات المدرسة' },
  list: { en: 'Videos', ar: 'مقاطع فيديو' },
} satisfies Record<string, Text>

export const videoUi = {
  play: { en: 'Play', ar: 'تشغيل' },
  pause: { en: 'Pause', ar: 'إيقاف مؤقت' },
  back: { en: 'Back 10 seconds', ar: 'رجوع 10 ثوانٍ' },
  forward: { en: 'Forward 10 seconds', ar: 'تقديم 10 ثوانٍ' },
  speed: { en: 'Playback speed', ar: 'سرعة التشغيل' },
  mute: { en: 'Mute', ar: 'كتم الصوت' },
  unmute: { en: 'Unmute', ar: 'تشغيل الصوت' },
  volume: { en: 'Volume', ar: 'مستوى الصوت' },
  seek: { en: 'Video position', ar: 'موضع الفيديو' },
  full: { en: 'Full screen', ar: 'ملء الشاشة' },
  exitFull: { en: 'Exit full screen', ar: 'الخروج من ملء الشاشة' },
  return: { en: 'Back to the large player', ar: 'العودة إلى المشغل الكبير' },
  closeMini: { en: 'Close the small player', ar: 'إغلاق المشغل الصغير' },
  error: { en: 'This video could not load here.', ar: 'تعذّر تحميل الفيديو هنا.' },
  onYoutube: { en: 'Watch on YouTube', ar: 'شاهده على يوتيوب' },
} satisfies Record<string, Text>

export const videos: { id: string; title: Text; seconds: number }[] = [
  { id: 'KVaNW7RfDNA', title: { en: 'UAE National Day', ar: 'اليوم الوطني الإماراتي' }, seconds: 722 },
  { id: 'DHPJLlLCK8E', title: { en: 'Flag Day', ar: 'يوم العلم' }, seconds: 279 },
  { id: '94BjfQmpkSA', title: { en: 'Red Day', ar: 'اليوم الأحمر' }, seconds: 400 },
]

export const admissions = {
  title: { en: 'Admissions', ar: 'القبول والتسجيل' },
  body: {
    en: 'Be part of a school community that combines strong values, quality learning and future-ready skills.',
    ar: 'كونوا جزءًا من مجتمع مدرسي يجمع بين القيم الراسخة والتعليم النوعي ومهارات المستقبل.',
  },
  documents: { en: 'Required documents', ar: 'المستندات المطلوبة' },
} satisfies Record<string, Text>

export const footer = {
  contact: { en: 'Contact Us', ar: 'تواصل معنا' },
  explore: { en: 'Quick Links', ar: 'روابط سريعة' },
  parents: { en: 'Parent Services', ar: 'خدمات أولياء الأمور' },
  follow: { en: 'Follow Us', ar: 'تابعنا' },
  address: { en: 'Al Azra, Sharjah, United Arab Emirates', ar: 'العزرة، الشارقة، الإمارات العربية المتحدة' },
  rights: { en: 'All rights reserved.', ar: 'جميع الحقوق محفوظة.' },
} satisfies Record<string, Text>
