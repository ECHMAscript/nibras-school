// Words for the Admissions page. The procedure and documents are the school's own (see .claude/team/content.md).
import type { Text } from '../content'

export const intro = {
  title: { en: 'Admissions', ar: 'القبول والتسجيل' },
  lede: {
    en: 'Five steps from first enquiry to registration, the eight documents to bring, and the age for each grade.',
    ar: 'خمس خطوات من أول استفسار حتى إتمام التسجيل، والمستندات الثمانية المطلوبة، والعمر المناسب لكل صف.',
  },
  jump: { en: 'On this page', ar: 'في هذه الصفحة' },
  route: { en: 'The steps', ar: 'الخطوات' },
  folder: { en: 'Documents', ar: 'المستندات' },
  ages: { en: 'Ages and grades', ar: 'الأعمار والصفوف' },
} satisfies Record<string, Text>

export const route = {
  title: { en: 'From enquiry to enrolment', ar: 'من الاستفسار إلى التسجيل' },
  steps: [
    {
      title: { en: 'Apply or enquire', ar: 'قدّم طلبك أو استفسر' },
      body: { en: 'Send the registration form online, or call the school.', ar: 'أرسل نموذج التسجيل عبر الإنترنت، أو اتصل بالمدرسة.' },
    },
    {
      title: { en: 'The school contacts you', ar: 'تتواصل معك المدرسة' },
      body: { en: 'The school arranges an appointment for your child’s assessment.', ar: 'تحدّد المدرسة موعدًا لتقييم طفلك.' },
      gate: { en: 'If a place is available', ar: 'إذا توفّر مقعد' },
    },
    {
      title: { en: 'Assessment', ar: 'التقييم' },
      body: { en: 'Your child sits an assessment.', ar: 'يخضع طفلك لتقييم.' },
    },
    {
      title: { en: 'Complete registration', ar: 'استكمال التسجيل' },
      body: { en: 'You are invited back, and the parent or guardian fills in the Application of Admissions form.', ar: 'تُدعى مجددًا إلى المدرسة، ويملأ ولي الأمر نموذج طلب القبول.' },
      gate: { en: 'If your child passes', ar: 'إذا اجتاز طفلك التقييم' },
    },
    {
      title: { en: 'Arrange fees', ar: 'ترتيب الرسوم' },
      body: { en: 'Visit the accounts department to arrange fees.', ar: 'زُر قسم الحسابات لترتيب الرسوم.' },
    },
  ] as { title: Text; body: Text; gate?: Text }[],
  gateLabel: { en: 'Condition', ar: 'شرط' },
} 

export const folder = {
  title: { en: 'Your registration folder', ar: 'ملف التسجيل' },
  body: {
    en: 'Bring these eight documents when you are invited to complete registration. Tick each one as you gather it.',
    ar: 'أحضر هذه المستندات الثمانية عند دعوتك لاستكمال التسجيل. ضع علامة على كل مستند عند تجهيزه.',
  },
  docs: [
    { en: '6 recent passport-size photographs', ar: '٦ صور شخصية حديثة بمقاس جواز السفر' },
    { en: 'Copy of the child’s passport, with UAE entry stamp or valid residence visa if non-Emirati', ar: 'نسخة من جواز سفر الطفل، مع ختم الدخول إلى الدولة أو تأشيرة إقامة سارية لغير المواطنين' },
    { en: 'Copy of the father’s or guardian’s passport, on the same conditions', ar: 'نسخة من جواز سفر الأب أو ولي الأمر، بالشروط نفسها' },
    { en: 'Certified copy of the child’s last school report, with the school stamp', ar: 'نسخة مصدّقة من آخر شهادة مدرسية للطفل، مختومة بختم المدرسة' },
    { en: 'Birth certificate', ar: 'شهادة الميلاد' },
    { en: 'Copy of the vaccination record', ar: 'نسخة من سجل التطعيمات' },
    { en: 'Copy of the child’s and the father’s or guardian’s Emirates ID', ar: 'نسخة من الهوية الإماراتية للطفل وللأب أو ولي الأمر' },
    { en: 'School transfer letter', ar: 'شهادة نقل من المدرسة السابقة' },
  ] satisfies Text[],
  ready: { en: 'ready', ar: 'جاهزة' },
  of: { en: 'of', ar: 'من' },
  done: { en: 'Your folder is ready.', ar: 'ملفك جاهز.' },
  print: { en: 'Print the list', ar: 'اطبع القائمة' },
  clear: { en: 'Clear ticks', ar: 'امسح العلامات' },
  privacy: {
    en: 'Ticks stay on this device only. Nothing is sent to the school.',
    ar: 'تبقى العلامات على هذا الجهاز فقط، ولا يُرسل شيء إلى المدرسة.',
  },
  official: { en: 'The school’s own documents page', ar: 'صفحة المستندات على موقع المدرسة' },
  star: { en: 'Eight-point star: one point lights for each document ready', ar: 'نجمة ثمانية الرؤوس: يضيء رأس لكل مستند جاهز' },
}

export const ages = {
  title: { en: 'Which grade?', ar: 'في أي صف؟' },
  body: {
    en: 'Grade placement goes by your child’s age on the cut-off date of 31 August.',
    ar: 'يُحدَّد الصف بحسب عمر طفلك في تاريخ ٣١ أغسطس.',
  },
  years: { en: 'years', ar: 'سنوات' },
  /** Arabic counts from 11 up take the singular. */
  yearsMany: { en: 'years', ar: 'سنة' },
  ageOn: { en: 'Age on 31 August', ar: 'العمر في ٣١ أغسطس' },
  grades: [
    { en: 'Pre-KG', ar: 'ما قبل الروضة' },
    { en: 'KG1', ar: 'الروضة الأولى' },
    { en: 'KG2', ar: 'الروضة الثانية' },
    { en: 'Grade 1', ar: 'الصف الأول' },
    { en: 'Grade 2', ar: 'الصف الثاني' },
    { en: 'Grade 3', ar: 'الصف الثالث' },
    { en: 'Grade 4', ar: 'الصف الرابع' },
    { en: 'Grade 5', ar: 'الصف الخامس' },
    { en: 'Grade 6', ar: 'الصف السادس' },
    { en: 'Grade 7', ar: 'الصف السابع' },
    { en: 'Grade 8', ar: 'الصف الثامن' },
    { en: 'Grade 9', ar: 'الصف التاسع' },
  ] satisfies Text[],
  later: { en: 'Grades 10 to 12', ar: 'الصفوف من العاشر إلى الثاني عشر' },
  ask: { en: 'Ask admissions', ar: 'اسأل قسم القبول' },
  note: {
    en: 'Exact birth-date ranges for this year: confirm with admissions.',
    ar: 'نطاقات تواريخ الميلاد لهذا العام: يُرجى التأكد منها مع قسم القبول.',
  },
}

export const ask = {
  title: { en: 'Questions before you apply?', ar: 'لديك أسئلة قبل التسجيل؟' },
  body: { en: 'Call or email the school.', ar: 'اتصل بالمدرسة أو راسلها بالبريد الإلكتروني.' },
}
