// Words for the Curriculum page. Strands and focuses are the school's own words (see team-notes/content.md).
import type { Text } from '../content'

export const head = {
  sheet: { en: 'Plan of learning', ar: 'مخطط التعلّم' },
  title: { en: 'Curriculum', ar: 'المنهاج' },
  lede: {
    en: 'An American curriculum from KG to Grade 12, balancing academic excellence, creativity, critical thinking and character development.',
    ar: 'منهاج أمريكي من الروضة حتى الصف الثاني عشر، يوازن بين التميّز الأكاديمي والإبداع والتفكير الناقد وبناء الشخصية.',
  },
}

export const plan = {
  /** Read by screen readers in place of the drawing; the schedule beside it carries the detail. */
  label: {
    en: 'Plan of a courtyard house: four rooms, one for each strand, around a court named the whole child.',
    ar: 'مخطط بيت ذي فناء: أربع غرف، لكل جانب غرفة، حول فناء اسمه الطفل في كل جوانبه.',
  },
  rooms: [
    { en: 'Academic excellence', ar: 'التميّز الأكاديمي' },
    { en: 'Creativity', ar: 'الإبداع' },
    { en: 'Critical thinking', ar: 'التفكير الناقد' },
    { en: 'Character development', ar: 'بناء الشخصية' },
  ] satisfies Text[],
  court: { en: 'The whole child', ar: 'الطفل في كل جوانبه' },
  courtTag: { en: 'Court', ar: 'الفناء' },
  caption: {
    en: 'Drawn like a Sharjah courtyard house: four rooms, one open court at the heart.',
    ar: 'مرسوم على هيئة بيت شارقيّ ذي فناء: أربع غرف حول فناء مفتوح في القلب.',
  },
}

export const schedule = {
  title: { en: 'Schedule of spaces', ar: 'جدول الفراغات' },
  number: { en: 'No.', ar: 'رقم' },
  space: { en: 'Space', ar: 'الفراغ' },
  room: { en: 'Room', ar: 'غرفة' },
  focuses: [
    { en: 'Academic growth', ar: 'النمو الأكاديمي' },
    { en: 'Personal well-being', ar: 'الرفاه الشخصي' },
    { en: 'Social skills', ar: 'المهارات الاجتماعية' },
    { en: 'Global citizenship', ar: 'المواطنة العالمية' },
  ] satisfies Text[],
}

export const block = {
  drawing: { en: 'Drawing for', ar: 'مخطط لـ' },
  school: { en: 'Nibras Al‑Iman Private School', ar: 'مدرسة نبراس الإيمان الخاصة' },
  curriculum: { en: 'Curriculum', ar: 'المنهاج' },
  american: { en: 'American', ar: 'أمريكي' },
  grades: { en: 'Stages', ar: 'المراحل' },
  gradesValue: { en: 'KG to Grade 12', ar: 'من الروضة إلى الصف الثاني عشر' },
  accredited: { en: 'Accreditation', ar: 'الاعتماد' },
}

export const scale = {
  title: { en: 'KG to Grade 12', ar: 'من الروضة إلى الصف الثاني عشر' },
  lede: { en: 'One arch for each year: two in kindergarten, then twelve grades.', ar: 'لكل سنة قوس: سنتان في الروضة، ثم اثنا عشر صفًا.' },
  kg: { en: 'KG', ar: 'الروضة' },
  grades: { en: 'Grades', ar: 'الصفوف' },
  /** KG1 and KG2 as on the Admissions page; Arabic keeps a space before the digit. */
  kgYear: { en: 'KG', ar: 'روضة ' },
  grade: { en: 'Grade', ar: 'الصف' },
  missing: {
    en: 'Subjects and programs, stage by stage: to be supplied by the school.',
    ar: 'المواد والبرامج لكل مرحلة: تُضاف عند استلامها من المدرسة.',
  },
  official: { en: 'Curriculum page on the school’s current website', ar: 'صفحة المنهاج على موقع المدرسة الحالي' },
}
