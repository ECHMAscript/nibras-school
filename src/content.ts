// All words, links and photos for the home page live here, in English and Arabic.

export type Lang = 'en' | 'ar'
export type Text = Record<Lang, string>

// Photos are served from the school's current website. Move them into the project
// before that website is switched off.
const SCHOOL = 'https://www.nibrasimansch.com'
const gallery = (file: string) => `${SCHOOL}/uploads/gallery/${file}.jpg`
const post = (file: string) => `${SCHOOL}/uploads/posts/${file}.jpg`

export const links = {
  register: `${SCHOOL}/register`,
  documents: `${SCHOOL}/details/required-documents`,
  albums: `${SCHOOL}/module/albums`,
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

export const nav: { id: string; label: Text }[] = [
  { id: 'about', label: { en: 'About', ar: 'عن المدرسة' } },
  { id: 'values', label: { en: 'Our values', ar: 'قيمنا' } },
  { id: 'gallery', label: { en: 'School life', ar: 'الحياة المدرسية' } },
  { id: 'videos', label: { en: 'Videos', ar: 'الفيديو' } },
  { id: 'admissions', label: { en: 'Admissions', ar: 'القبول' } },
  { id: 'contact', label: { en: 'Contact', ar: 'تواصل معنا' } },
]

export const ui = {
  skip: { en: 'Skip to content', ar: 'انتقل إلى المحتوى' },
  home: { en: 'Nibras Al-Iman home', ar: 'الصفحة الرئيسية' },
  menu: { en: 'Menu', ar: 'القائمة' },
  close: { en: 'Close', ar: 'إغلاق' },
  portal: { en: 'Parent portal', ar: 'بوابة أولياء الأمور' },
  register: { en: 'Register', ar: 'سجّل الآن' },
  registerChild: { en: 'Register your child', ar: 'سجّل طفلك' },
  seeSchool: { en: 'See school life', ar: 'شاهد الحياة المدرسية' },
  highlights: { en: 'School highlights', ar: 'أبرز اللحظات' },
  slide: { en: 'Show slide', ar: 'اعرض الشريحة' },
  pauseSlides: { en: 'Pause slides', ar: 'إيقاف العرض' },
  playSlides: { en: 'Play slides', ar: 'تشغيل العرض' },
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
  /** Crop for Arabic, where the arch curves in from the other side. */
  focusAr?: string
}

export const slides: Slide[] = [
  {
    title: { en: 'A lamp of faith, a light for learning', ar: 'نبراسٌ للإيمان، ونورٌ للعلم' },
    body: {
      en: 'An American-curriculum school in Al Azra, Sharjah, where children grow in knowledge, character and faith from kindergarten to Grade 12.',
      ar: 'مدرسة بمنهاج أمريكي في العزرة بالشارقة، ينمو فيها أبناؤنا علمًا وخُلقًا وإيمانًا من الروضة حتى الصف الثاني عشر.',
    },
    image: gallery('1c0137a9edf67d5f55cafd91e7486151'),
    alt: { en: 'Young students holding Ramadan lanterns in the school courtyard', ar: 'أطفال يحملون فوانيس رمضان في ساحة المدرسة' },
    focus: '50% 40%',
    focusAr: '100% 40%',
  },
  {
    title: { en: 'Proud of our Emirates', ar: 'فخورون بإماراتنا' },
    body: {
      en: 'On Flag Day and National Day our courtyard fills with poetry, traditional dress and love for the Union.',
      ar: 'في يوم العلم واليوم الوطني تمتلئ ساحة مدرستنا بالشعر والزي التراثي وحب الاتحاد.',
    },
    image: 'https://i.ytimg.com/vi/KVaNW7RfDNA/maxresdefault.jpg',
    alt: { en: 'Students in Emirati dress carrying the UAE flag on National Day', ar: 'طلاب بالزي الإماراتي يحملون علم الدولة في اليوم الوطني' },
    focus: '74% 50%',
    focusAr: '96% 50%',
  },
  {
    title: { en: 'Big ideas, built by hand', ar: 'أفكار كبيرة تصنعها أيديهم' },
    body: {
      en: 'Our students designed a green city of their own, complete with a hospital, a mall and solar panels.',
      ar: 'صمّم طلابنا مدينتهم الخضراء بأنفسهم، بمستشفاها ومركز تسوقها وألواحها الشمسية.',
    },
    image: post('97f6e40fcaa9c24a233f712ede18714c'),
    alt: { en: 'Students presenting their Green City model', ar: 'طالبات يعرضن نموذج المدينة الخضراء' },
    focus: '58% 50%',
  },
  {
    title: { en: 'Rooted in heritage, sailing ahead', ar: 'جذورنا تراث، ووجهتنا المستقبل' },
    body: {
      en: 'On their trip to Sharjah Aquarium, our kindergarten children stood beside the wooden dhows that once carried this coast to the world.',
      ar: 'في رحلتهم إلى مربى الشارقة للأحياء المائية، وقف أطفال الروضة بجانب السفن الخشبية التي حملت أهل هذا الساحل إلى العالم.',
    },
    image: gallery('5cea10a6fdff4a2ff5c4157b34259432'),
    alt: { en: 'Kindergarten children in front of a traditional wooden dhow', ar: 'أطفال الروضة أمام سفينة خشبية تقليدية' },
    focus: '50% 60%',
  },
]

export const about = {
  title: { en: 'Nibras means lamp', ar: 'النبراس هو المصباح' },
  body: {
    en: 'It is the light you carry so that others can see the way. That is the school we want to be: strong academics, Islamic values and a deep love for the Emirates, held together in one place.',
    ar: 'هو النور الذي تحمله ليرى الآخرون الطريق. وهكذا نريد لمدرستنا أن تكون: تعليم متين، وقيم إسلامية، وحب عميق للإمارات، في مكان واحد.',
  },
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
  title: { en: 'Six values we live by', ar: 'ست قيم نعيش بها' },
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

export const galleryIntro = {
  title: { en: 'A window into our school', ar: 'نافذة على مدرستنا' },
  body: { en: 'Ramadan mornings, science experiments, trips around Sharjah. Open a window to look closer.', ar: 'صباحات رمضان، وتجارب العلوم، ورحلات في الشارقة. افتح نافذة لترى عن قرب.' },
  all: { en: 'See all photo albums', ar: 'كل ألبومات الصور' },
} satisfies Record<string, Text>

export const photos: { src: string; caption: Text; focus?: string }[] = [
  { src: gallery('e3978992b575df33674648573d4ed9bb'), caption: { en: 'Ramadan at school', ar: 'رمضان في المدرسة' }, focus: '50% 30%' },
  { src: post('425a2480b0d484e262f373a9fd3466ec'), caption: { en: 'Science experiments', ar: 'تجارب العلوم' }, focus: '60% 50%' },
  { src: gallery('5bdde7cab0742834677c6af9a5289f93'), caption: { en: 'Global Day 2025', ar: 'اليوم العالمي 2025' }, focus: '45% 50%' },
  { src: gallery('d0cf64627456acf907d5d763f9cc023d'), caption: { en: 'Holy Quran competition ceremony', ar: 'حفل مسابقة القرآن الكريم' }, focus: '62% 50%' },
  { src: gallery('7c1ee1d560644dbc7ae981c5737c19b0'), caption: { en: 'Science museum trip', ar: 'رحلة إلى متحف العلوم' }, focus: '50% 40%' },
  { src: gallery('2a5536363e6ba2ecac80966549fee3ed'), caption: { en: 'Carrying the lantern', ar: 'حاملة الفانوس' }, focus: '50% 45%' },
  { src: gallery('f3063f1bc6b45bb42792edc861f9655f'), caption: { en: 'Sharjah Aquarium', ar: 'مربى الشارقة للأحياء المائية' }, focus: '50% 70%' },
  { src: post('e4ff4d4259d6fcfb0cd765f4c506af4d'), caption: { en: 'KG2 graduation', ar: 'تخريج الروضة الثانية' }, focus: '55% 50%' },
]

export const videoIntro = {
  title: { en: 'Watch our celebrations', ar: 'شاهد احتفالاتنا' },
} satisfies Record<string, Text>

export const videoUi = {
  play: { en: 'Play', ar: 'تشغيل' },
  pause: { en: 'Pause', ar: 'إيقاف مؤقت' },
  mute: { en: 'Mute', ar: 'كتم الصوت' },
  unmute: { en: 'Unmute', ar: 'تشغيل الصوت' },
  volume: { en: 'Volume', ar: 'مستوى الصوت' },
  seek: { en: 'Video position', ar: 'موضع الفيديو' },
  full: { en: 'Full screen', ar: 'ملء الشاشة' },
  exitFull: { en: 'Exit full screen', ar: 'الخروج من ملء الشاشة' },
  error: { en: 'This video could not load here.', ar: 'تعذّر تحميل الفيديو هنا.' },
  onYoutube: { en: 'Watch on YouTube', ar: 'شاهده على يوتيوب' },
} satisfies Record<string, Text>

export const videos: { id: string; title: Text }[] = [
  { id: 'KVaNW7RfDNA', title: { en: 'UAE National Day', ar: 'اليوم الوطني الإماراتي' } },
  { id: 'DHPJLlLCK8E', title: { en: 'Flag Day', ar: 'يوم العلم' } },
  { id: '94BjfQmpkSA', title: { en: 'Red Day', ar: 'اليوم الأحمر' } },
]

export const admissions = {
  title: { en: 'Join the Nibras family', ar: 'انضموا إلى عائلة نبراس' },
  documents: { en: 'See required documents', ar: 'المستندات المطلوبة' },
} satisfies Record<string, Text>

export const steps: { title: Text; body: Text }[] = [
  { title: { en: 'Apply', ar: 'قدّم الطلب' }, body: { en: 'Send the registration form. We contact you when a place is available.', ar: 'أرسل نموذج التسجيل، ونتواصل معك عند توفر مقعد.' } },
  { title: { en: 'Assessment', ar: 'التقييم' }, body: { en: 'We arrange an appointment for your child to sit an assessment.', ar: 'نحدد موعدًا لطفلك لإجراء اختبار التقييم.' } },
  { title: { en: 'Enrol', ar: 'أكمل التسجيل' }, body: { en: 'Visit us to complete the admission form and arrange fees.', ar: 'تفضل بزيارتنا لاستكمال نموذج القبول وترتيب الرسوم.' } },
]

export const footer = {
  contact: { en: 'Contact us', ar: 'تواصل معنا' },
  explore: { en: 'Explore', ar: 'استكشف' },
  follow: { en: 'Follow us', ar: 'تابعنا' },
  address: { en: 'Al Azra, Sharjah, United Arab Emirates', ar: 'العزرة، الشارقة، الإمارات العربية المتحدة' },
  rights: { en: 'All rights reserved.', ar: 'جميع الحقوق محفوظة.' },
} satisfies Record<string, Text>
