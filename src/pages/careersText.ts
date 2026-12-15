// Words for the Careers page. The school has not supplied vacancies, so the board says so.
import type { Text } from '../content'

export const careers = {
  kicker: { en: 'Careers', ar: 'الوظائف' },
  title: { en: 'Work with us', ar: 'انضمّ إلينا' },
  lede: {
    en: 'Join the educators of Nibras Al‑Iman: an American-curriculum school, KG to Grade 12, in Al Azra, Sharjah.',
    ar: 'انضمّ إلى معلّمي نبراس الإيمان: مدرسة بمنهاج أمريكي، من الروضة حتى الصف الثاني عشر، في العزرة بالشارقة.',
  },
  see: { en: 'Vacancies board', ar: 'لوحة الشواغر' },
} satisfies Record<string, Text>

export const board = {
  title: { en: 'Vacancies board', ar: 'لوحة الشواغر' },
  status: { en: 'To be supplied by the school', ar: 'تُضاف عند استلامها من المدرسة' },
  note: {
    en: 'Placeholder: when the school supplies its vacancies, each role will take a row on this board.',
    ar: 'محتوى مؤقت: عندما تزوّدنا المدرسة بالشواغر، ستأخذ كل وظيفة سطرًا في هذه اللوحة.',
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
