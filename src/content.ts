// All words, links and photos for the home page live here, in English and Arabic.

export type Lang = 'en' | 'ar'
export type Text = Record<Lang, string>

const SCHOOL = 'https://www.nibrasimansch.com'

// Stand-in photos from Unsplash, free to use, until the school's own arrive.
// None of them show Nibras students, so captions must not suggest they do.
const stock = (id: string, width = 1100) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=max&q=75&w=${width}`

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

/** Screen-reader names for the social icons, spelled the way each brand spells itself. */
export const socialLabel = { instagram: 'Instagram', youtube: 'YouTube', facebook: 'Facebook' } as const

export const contact = {
  phones: ['06-562 7288', '050-506 7954', '056-621 4483'],
  email: 'nibras.aliman@hotmail.com',
}

// Every page but the home page sits one folder down, so links change with the page being read.
export type Page = 'home' | 'gallery' | 'about' | 'admissions' | 'contact' | 'curriculum' | 'careers'
export const page = (document.documentElement.dataset.page ?? 'home') as Page
export const isGalleryPage = page === 'gallery'
/** Pages that exist so far. A nav item for any other id points at a section of the home page. */
export const builtPages = new Set<string>(['gallery', 'about', 'admissions', 'contact', 'curriculum', 'careers'])
const home = page === 'home' ? '' : '../'
export const homeHref = home || '#main'
export const pageHref = (id: string) => (id === page ? '#main' : `${home}${id}/`)
export const galleryHref = pageHref('gallery')
export const sectionHref = (id: string) =>
  builtPages.has(id) ? pageHref(id) : id === 'contact' ? '#contact' : `${home}#${id}`

export const nav: { id: string; label: Text }[] = [
  { id: 'about', label: { en: 'About', ar: 'عن المدرسة' } },
  { id: 'curriculum', label: { en: 'Curriculum', ar: 'المنهاج' } },
  { id: 'admissions', label: { en: 'Admissions', ar: 'القبول' } },
  { id: 'gallery', label: { en: 'Gallery', ar: 'معرض الصور' } },
  { id: 'careers', label: { en: 'Careers', ar: 'الوظائف' } },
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
    image: stock('1713071088166-9fd3a06d65b8', 1600),
    alt: { en: 'A father and son in traditional Gulf dress', ar: 'أب وابنه بالزي الخليجي التقليدي' },
    focus: '50% 27%',
  },
  {
    title: { en: 'Proud of our Emirates, educating for tomorrow', ar: 'فخورون بإماراتنا، نعلّم لأجل الغد' },
    body: {
      en: 'On Flag Day and National Day our courtyard fills with poetry, traditional dress and love for the Union.',
      ar: 'في يوم العلم واليوم الوطني تمتلئ ساحة مدرستنا بالشعر والزي التراثي وحب الاتحاد.',
    },
    image: stock('1720722023447-b00d085369d6', 1600),
    alt: { en: 'A man in a kandura carrying the UAE flag across the desert', ar: 'رجل بالكندورة يحمل علم الإمارات في الصحراء' },
    focus: '50% 48%',
  },
  {
    title: { en: 'Faith and knowledge, side by side', ar: 'الإيمان والعلم جنبًا إلى جنب' },
    body: {
      en: 'Islamic values guide how we teach, from the Holy Quran to the science lab.',
      ar: 'القيم الإسلامية تهدي تعليمنا، من القرآن الكريم إلى مختبر العلوم.',
    },
    image: stock('1629273229664-11fabc0becc0', 1600),
    alt: { en: 'Boys reading the Quran together', ar: 'أولاد يقرؤون القرآن معًا' },
    focus: '50% 50%',
  },
  {
    title: { en: 'Rooted in heritage, sailing ahead', ar: 'جذورنا تراث، ووجهتنا المستقبل' },
    body: {
      en: 'Wooden dhows once carried this coast to the world. Knowledge will carry our students even further.',
      ar: 'حملت السفن الخشبية أهل هذا الساحل إلى العالم، وسيحمل العلم طلابنا إلى أبعد من ذلك.',
    },
    image: stock('1615399144021-822ba908c6f3', 1600),
    alt: { en: 'A wooden boat sailing past desert mountains', ar: 'سفينة خشبية تبحر أمام جبال صحراوية' },
    focus: '60% 55%',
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
  { title: { en: 'Academic Excellence', ar: 'التميز الأكاديمي' }, image: stock('1759922378123-a1f4f1e39bae'), focus: '50% 60%', href: links.curriculum },
  { title: { en: 'UAE Identity and Values', ar: 'الهوية والقيم الإماراتية' }, image: stock('1713668834451-d47330647707'), focus: '50% 45%', href: '#videos' },
  { title: { en: 'Innovation and Skills', ar: 'الابتكار والمهارات' }, image: stock('1743677077216-00a458eff9e0'), focus: '50% 45%', href: galleryHref },
]

export const galleryIntro = {
  title: { en: 'School Life', ar: 'الحياة المدرسية' },
  body: {
    en: 'Turn the dial to explore the world our students are growing up in: faith, learning and the Emirates.',
    ar: 'أدر القرص لتستكشف العالم الذي ينشأ فيه طلابنا: الإيمان والعلم والإمارات.',
  },
  open: { en: 'Open the full gallery', ar: 'افتح المعرض كاملًا' },
} satisfies Record<string, Text>

export type Topic = 'heritage' | 'faith' | 'learning' | 'emirates'

export const topics: { id: Topic | 'all'; label: Text }[] = [
  { id: 'all', label: { en: 'All photos', ar: 'كل الصور' } },
  { id: 'heritage', label: { en: 'Heritage', ar: 'التراث' } },
  { id: 'faith', label: { en: 'Faith', ar: 'الإيمان' } },
  { id: 'learning', label: { en: 'Learning', ar: 'التعلّم' } },
  { id: 'emirates', label: { en: 'The Emirates', ar: 'الإمارات' } },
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
  { src: stock('1621878166843-d060a5ff51ea'), caption: { en: 'Dressed in tradition', ar: 'بالزي التقليدي' }, topic: 'heritage', focus: '50% 25%', size: 'tall', dial: true },
  { src: stock('1743677077216-00a458eff9e0'), caption: { en: 'Meeting the future', ar: 'لقاء مع المستقبل' }, topic: 'learning', focus: '50% 40%', size: 'wide', dial: true },
  { src: stock('1765878108610-1797ff4d5fef'), caption: { en: 'A Ramadan lantern', ar: 'فانوس رمضان' }, topic: 'faith', focus: '50% 60%', dial: true },
  { src: stock('1720722023447-b00d085369d6'), caption: { en: 'Pride in the Union', ar: 'الفخر بالاتحاد' }, topic: 'emirates', focus: '60% 50%', size: 'big', dial: true },
  { src: stock('1629273229664-11fabc0becc0'), caption: { en: 'Reading the Quran', ar: 'قراءة القرآن الكريم' }, topic: 'faith', focus: '45% 50%', size: 'wide', dial: true },
  { src: stock('1707057919783-8d7263383864'), caption: { en: 'White stone and palms', ar: 'حجر أبيض ونخيل' }, topic: 'emirates', focus: '50% 40%', size: 'tall', dial: true },
  { src: stock('1666281134747-caa676fc2201'), caption: { en: 'Learning side by side', ar: 'نتعلّم معًا' }, topic: 'learning', focus: '50% 45%', size: 'wide', dial: true },
  { src: stock('1615399144021-822ba908c6f3'), caption: { en: 'Wooden boat at sea', ar: 'سفينة خشبية في البحر' }, topic: 'heritage', focus: '72% 60%', dial: true },
  { src: stock('1633828763399-e29f1cd3f4c1'), caption: { en: 'Young scientist', ar: 'عالمة صغيرة' }, topic: 'learning', focus: '50% 35%' },
  { src: stock('1778067217860-971b430b84c6'), caption: { en: 'Mosque by night', ar: 'مسجد في الليل' }, topic: 'faith', focus: '50% 55%', size: 'wide' },
  { src: stock('1644461561575-646221bef671'), caption: { en: 'The Holy Quran', ar: 'القرآن الكريم' }, topic: 'faith', focus: '55% 50%' },
  { src: stock('1707745736009-21c1af000560'), caption: { en: 'Ramadan smiles', ar: 'ابتسامات رمضان' }, topic: 'faith', focus: '50% 35%', size: 'tall' },
  { src: stock('1737228813532-9cd720824ba7'), caption: { en: 'Built to explore', ar: 'صُنع ليستكشف' }, topic: 'learning', focus: '50% 50%' },
  { src: stock('1713072048185-fc0a44cd3eb4'), caption: { en: 'From father to son', ar: 'من الأب إلى الابن' }, topic: 'heritage', focus: '50% 30%' },
  { src: stock('1687754715959-41fed2161528'), caption: { en: 'Museum of the Future, Dubai', ar: 'متحف المستقبل، دبي' }, topic: 'emirates', focus: '50% 50%', size: 'wide' },
  { src: stock('1646229227468-ba6eb534d368'), caption: { en: 'Arabic calligraphy', ar: 'الخط العربي' }, topic: 'heritage', focus: '50% 50%' },
  { src: stock('1713668834451-d47330647707'), caption: { en: 'Flag above the palms', ar: 'العلم فوق النخيل' }, topic: 'emirates', focus: '50% 40%' },
  { src: stock('1629273229214-d96be4552b9a'), caption: { en: 'A circle of learning', ar: 'حلقة علم' }, topic: 'faith', focus: '50% 45%', size: 'wide' },
]

export const galleryCover = stock('1771148886150-fe1784951a68', 1200)

export const galleryPage = {
  title: { en: 'Gallery', ar: 'معرض نبراس' },
  body: {
    en: 'The faith, learning and heritage that shape life at Nibras, in films and photographs.',
    ar: 'الإيمان والعلم والتراث الذي يشكّل الحياة في نبراس، بالفيديو والصور.',
  },
  watch: { en: 'Watch the videos', ar: 'شاهد الفيديو' },
  browse: { en: 'Browse the photos', ar: 'تصفح الصور' },
  photos: { en: 'Photographs', ar: 'الصور' },
  filter: { en: 'Filter photos', ar: 'تصفية الصور' },
  cover: { en: 'Colorful metal lanterns glowing in a market', ar: 'فوانيس معدنية ملونة مضيئة في سوق' },
  credit: { en: 'Illustrative photos from Unsplash.', ar: 'صور توضيحية من Unsplash.' },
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
