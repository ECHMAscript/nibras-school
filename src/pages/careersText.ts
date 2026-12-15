// Words for the Careers page. The school has not supplied vacancies, so the board says so.
import type { Text } from '../content'

export const careers = {
  kicker: { en: 'Careers', ar: 'الوظائف' },
  title: { en: 'Work with us', ar: 'انضمّ إلينا' },
  lede: {
    en: 'Join the educators of Nibras Al‑Iman: an American-curriculum school, KG to Grade 12, in Al Azra, Sharjah.',
    ar: 'انضمّ إلى معلّمي نبراس الإيمان: مدرسة بمنهاج أمريكي، من الروضة حتى الصف الثاني عشر، في العزرة بالشارقة.',
  },
  see: { en: 'Open roles', ar: 'الوظائف المتاحة' },
} satisfies Record<string, Text>

/**
 * A role, ready for the school to fill in. Each one takes a row on the vacancies ledger.
 * Leave the list empty until the school supplies real vacancies: the ledger then says so.
 */
export type Vacancy = {
  title: Text
  /** Stage and subject, e.g. "Grades 6 to 8, Science". */
  stage: Text
  /** Full time, part time, and so on. */
  type: Text
  /** Optional closing date as YYYY-MM-DD; the row disappears after it. */
  closes?: string
  /** An online application, if the school has one. Otherwise Apply opens an email to the school. */
  applyUrl?: string
}

export const vacancies: Vacancy[] = []

export const board = {
  kicker: { en: 'Vacancies', ar: 'الشواغر' },
  title: { en: 'Open roles', ar: 'الوظائف المتاحة' },
  role: { en: 'Role', ar: 'الوظيفة' },
  stage: { en: 'Stage and subject', ar: 'المرحلة والمادة' },
  type: { en: 'Type', ar: 'نوع الدوام' },
  apply: { en: 'How to apply', ar: 'طريقة التقديم' },
  applyEmail: { en: 'Apply by email', ar: 'قدّم عبر البريد' },
  applyOnline: { en: 'Apply online', ar: 'قدّم عبر الإنترنت' },
  subject: { en: 'Application', ar: 'طلب توظيف' },
  /** Fills in the email body, since an email link cannot attach the CV itself. */
  cv: { en: 'Please attach your CV.', ar: 'يُرجى إرفاق سيرتك الذاتية.' },
  byEmail: { en: 'Applications by email go to', ar: 'تُرسل طلبات التوظيف بالبريد إلى' },
  status: { en: 'Vacancies: to be supplied by the school', ar: 'الشواغر: تُضاف عند استلامها من المدرسة' },
  /** Shown once roles have been supplied but every one has closed. */
  noneOpen: {
    en: 'No roles are open at the moment. You are welcome to introduce yourself below.',
    ar: 'لا توجد وظائف متاحة حاليًا. يسعدنا أن تعرّف بنفسك أدناه.',
  },
  note: {
    en: 'When the school supplies its vacancies, each role will take a row here: the role, its stage and subject, the type of post, and how to apply.',
    ar: 'عندما تزوّدنا المدرسة بالشواغر، ستأخذ كل وظيفة سطرًا هنا: اسم الوظيفة، والمرحلة والمادة، ونوع الدوام، وطريقة التقديم.',
  },
}

export const why = {
  title: { en: 'What you would be part of', ar: 'ما ستكون جزءًا منه' },
  items: [
    {
      label: { en: 'Curriculum', ar: 'المنهاج' },
      body: { en: 'American curriculum, KG to Grade 12.', ar: 'منهاج أمريكي، من الروضة حتى الصف الثاني عشر.' },
    },
    {
      label: { en: 'Standards', ar: 'المعايير' },
      body: { en: 'Accredited by Cognia, the recognized American accreditation body.', ar: 'معتمدة من Cognia، هيئة الاعتماد الأمريكية المعترف بها.' },
    },
    {
      label: { en: 'Community', ar: 'المجتمع' },
      body: {
        en: 'Dedicated educators, supportive parents and motivated students, building a community of learning, respect and inspiration.',
        ar: 'معلّمون مخلصون وأولياء أمور داعمون وطلبة متحمّسون، يبنون معًا مجتمعًا قوامه التعلّم والاحترام والإلهام.',
      },
    },
  ] as { label: Text; body: Text }[],
  values: { en: 'Read our vision, mission and values', ar: 'اقرأ رؤيتنا ورسالتنا وقيمنا' },
}

export const introduce = {
  title: { en: 'Introduce yourself', ar: 'عرّف بنفسك' },
  body: {
    en: 'Until vacancies are posted here, you can write to the school. The contact letter opens with “working at the school” already chosen.',
    ar: 'إلى أن تُنشر الشواغر هنا، يمكنك مراسلة المدرسة. ستُفتح رسالة التواصل وقد اختير فيها موضوع «العمل في المدرسة».',
  },
  write: { en: 'Write to the school', ar: 'راسل المدرسة' },
}
