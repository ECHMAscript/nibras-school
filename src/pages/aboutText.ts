// Words for the About page, in English and Arabic. The story is the school's own text (see .claude/team/content.md).
import type { Text } from '../content'

export const lexicon = {
  kicker: { en: 'About the school', ar: 'عن المدرسة' },
  say: { en: 'nib·rās', ar: 'نِبْراس' },
  kind: { en: 'noun', ar: 'اسم' },
  senses: [
    { en: 'a lamp', ar: 'المصباح' },
    { en: 'a beacon', ar: 'المنارة' },
  ] satisfies Text[],
  lede: {
    en: 'A school that carries the name of a lamp: a light to learn by, and a beacon to steer by.',
    ar: 'مدرسة تحمل اسم المصباح: نورٌ نتعلّم به، ومنارةٌ نهتدي بها.',
  },
}

export const facts: { label: Text; value: Text }[] = [
  { label: { en: 'Curriculum', ar: 'المنهاج' }, value: { en: 'American', ar: 'أمريكي' } },
  { label: { en: 'Grades', ar: 'المراحل' }, value: { en: 'KG to Grade 12', ar: 'من الروضة إلى الصف الثاني عشر' } },
  { label: { en: 'Accreditation', ar: 'الاعتماد' }, value: { en: 'Cognia', ar: 'Cognia' } },
  { label: { en: 'Campus', ar: 'الحرم المدرسي' }, value: { en: 'Al Azra, Sharjah', ar: 'العزرة، الشارقة' } },
]

export const story = {
  title: { en: 'Who we are', ar: 'من نحن' },
  lamp: { en: 'The lamp the school is named after', ar: 'المصباح الذي سُمّيت به المدرسة' },
  parts: [
    {
      label: { en: 'A forward-looking school', ar: 'مدرسة تتطلع إلى المستقبل' },
      body: {
        en: 'Nibras Al Iman American Private School is a forward-looking educational institution dedicated to providing high-quality learning experiences for all students. We combine strong academic foundations with innovative teaching methods to prepare our learners for success in a rapidly changing world.',
        ar: 'مدرسة نبراس الإيمان الأمريكية الخاصة مؤسسة تعليمية تتطلع إلى المستقبل، وتلتزم بتقديم تجارب تعلّم عالية الجودة لجميع الطلبة. نجمع بين أسس أكاديمية متينة وأساليب تدريس مبتكرة لنُعدّ متعلمينا للنجاح في عالم سريع التغيّر.',
      },
    },
    {
      label: { en: 'A welcome for every learner', ar: 'ترحيب بكل متعلّم' },
      body: {
        en: 'Our school embraces diversity and fosters a welcoming, inclusive environment where students of all backgrounds feel valued and supported. With a curriculum that balances academic excellence, creativity, critical thinking, and character development, we aim to nurture future leaders who are confident, responsible, and lifelong learners.',
        ar: 'تحتضن مدرستنا التنوّع، وتوفّر بيئة مرحِّبة وشاملة يشعر فيها الطلبة من جميع الخلفيات بالتقدير والدعم. ومن خلال منهاج يوازن بين التميّز الأكاديمي والإبداع والتفكير الناقد وبناء الشخصية، نسعى إلى تنشئة قادة المستقبل: واثقين، ومسؤولين، ومتعلّمين مدى الحياة.',
      },
    },
    {
      label: { en: 'Beyond the classroom', ar: 'أبعد من جدران الصف' },
      body: {
        en: 'At Nibras, we believe that education goes beyond the classroom. We are committed to developing the whole child by focusing on academic growth, personal well-being, social skills, and global citizenship.',
        ar: 'نؤمن في نبراس بأن التعليم يتجاوز جدران الصف، ونلتزم بتنمية الطفل تنمية متكاملة، مع التركيز على النمو الأكاديمي، والرفاه الشخصي، والمهارات الاجتماعية، والمواطنة العالمية.',
      },
    },
  ],
  whole: [
    { en: 'Academic growth', ar: 'النمو الأكاديمي' },
    { en: 'Personal well-being', ar: 'الرفاه الشخصي' },
    { en: 'Social skills', ar: 'المهارات الاجتماعية' },
    { en: 'Global citizenship', ar: 'المواطنة العالمية' },
  ] satisfies Text[],
  cognia: {
    label: { en: 'Accredited by Cognia', ar: 'معتمدة من Cognia' },
    body: {
      en: 'Nibras Al Iman American Private School is proudly accredited by Cognia, the recognized American accreditation body, ensuring that our educational standards meet international benchmarks of quality and excellence.',
      ar: 'تفخر مدرسة نبراس الإيمان الأمريكية الخاصة باعتمادها من Cognia، هيئة الاعتماد الأمريكية المعترف بها، بما يضمن أن معاييرنا التعليمية تلبّي المعايير الدولية للجودة والتميّز.',
    },
  },
}

export const beam = {
  values: { en: 'What guides us', ar: 'ما يهدينا' },
  numbers: ['١', '٢', '٣', '٤', '٥', '٦'],
}

export const principal = {
  kicker: { en: 'Message from the principal', ar: 'كلمة مدير المدرسة' },
  title: { en: 'A word of welcome', ar: 'كلمة ترحيب' },
  body: {
    en: 'Message from the principal: to be supplied by the school.',
    ar: 'كلمة مدير المدرسة: تُضاف عند استلامها من المدرسة.',
  },
  sign: {
    en: "Principal's name, title and photograph: to be supplied by the school.",
    ar: 'اسم مدير المدرسة ومنصبه وصورته: تُضاف عند استلامها من المدرسة.',
  },
}

export const together = {
  title: { en: 'A community of learning, respect and inspiration', ar: 'مجتمع قوامه التعلّم والاحترام والإلهام' },
  body: {
    en: 'Together with our dedicated educators, supportive parents, and motivated students, we strive to build a community of learning, respect, and inspiration.',
    ar: 'ومعًا، مع معلّمينا المخلصين وأولياء الأمور الداعمين وطلبتنا المتحمّسين، نسعى إلى بناء مجتمع قوامه التعلّم والاحترام والإلهام.',
  },
  circle: [
    { en: 'Educators', ar: 'المعلّمون' },
    { en: 'Parents', ar: 'أولياء الأمور' },
    { en: 'Students', ar: 'الطلبة' },
  ] satisfies Text[],
  admissions: { en: 'How to apply', ar: 'كيف تسجّل' },
  contact: { en: 'Contact the school', ar: 'تواصل مع المدرسة' },
}
