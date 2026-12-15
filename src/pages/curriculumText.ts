// Words for the Curriculum page. Strands and focuses are the school's own words (see .claude/team/content.md).
import type { Text } from '../content'

export const plan = {
  title: { en: 'Curriculum', ar: 'المنهاج' },
  lede: {
    en: 'An American curriculum from KG to Grade 12, balancing academic excellence, creativity, critical thinking and character development.',
    ar: 'منهاج أمريكي من الروضة حتى الصف الثاني عشر، يوازن بين التميّز الأكاديمي والإبداع والتفكير الناقد وبناء الشخصية.',
  },
  sheet: { en: 'Plan of learning', ar: 'مخطط التعلّم' },
  caption: {
    en: 'Drawn like a Sharjah courtyard house: four rooms, one open court at the heart.',
    ar: 'مرسوم على هيئة بيت شارقيّ ذي فناء: أربع غرف حول فناء مفتوح في القلب.',
  },
  span: { en: 'KG', ar: 'الروضة' },
  spanEnd: { en: 'Grade 12', ar: 'الصف الثاني عشر' },
  rooms: [
    { en: 'Academic excellence', ar: 'التميّز الأكاديمي' },
    { en: 'Creativity', ar: 'الإبداع' },
    { en: 'Critical thinking', ar: 'التفكير الناقد' },
    { en: 'Character development', ar: 'بناء الشخصية' },
  ] satisfies Text[],
  room: { en: 'Room', ar: 'غرفة' },
  court: { en: 'The whole child', ar: 'الطفل في كل جوانبه' },
  courtLabel: { en: 'Court', ar: 'الفناء' },
  focuses: [
    { en: 'Academic growth', ar: 'النمو الأكاديمي' },
    { en: 'Personal well-being', ar: 'الرفاه الشخصي' },
    { en: 'Social skills', ar: 'المهارات الاجتماعية' },
    { en: 'Global citizenship', ar: 'المواطنة العالمية' },
  ] satisfies Text[],
  block: {
    drawing: { en: 'Drawing for', ar: 'مخطط لـ' },
    school: { en: 'Nibras Al‑Iman Private School', ar: 'مدرسة نبراس الإيمان الخاصة' },
    curriculum: { en: 'Curriculum', ar: 'المنهاج' },
    american: { en: 'American', ar: 'أمريكي' },
    accredited: { en: 'Accreditation', ar: 'الاعتماد' },
    grades: { en: 'Grades', ar: 'المراحل' },
    gradesValue: { en: 'KG to Grade 12', ar: 'من الروضة إلى الصف الثاني عشر' },
    place: { en: 'Al Azra, Sharjah', ar: 'العزرة، الشارقة' },
  },
}

export const colonnade = {
  title: { en: 'KG to Grade 12', ar: 'من الروضة إلى الصف الثاني عشر' },
  label: { en: 'Kindergarten years and grades', ar: 'سنوات الروضة والصفوف' },
  kg: [
    { en: 'KG1', ar: 'روضة ١' },
    { en: 'KG2', ar: 'روضة ٢' },
  ] satisfies Text[],
  grade: { en: 'Grades', ar: 'الصفوف' },
  legend: { en: 'Two kindergarten years, then Grades 1 to 12.', ar: 'سنتان في الروضة، ثم الصفوف من الأول إلى الثاني عشر.' },
  missing: {
    en: 'Subjects and programmes, stage by stage: to be supplied by the school.',
    ar: 'المواد والبرامج لكل مرحلة: تُضاف عند استلامها من المدرسة.',
  },
  official: { en: 'Curriculum page on the school’s current website', ar: 'صفحة المنهاج على موقع المدرسة الحالي' },
}
