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
    school: { en: 'Nibras Al-Iman Private School', ar: 'مدرسة نبراس الإيمان الخاصة' },
    curriculum: { en: 'Curriculum', ar: 'المنهاج' },
    american: { en: 'American', ar: 'أمريكي' },
    accredited: { en: 'Accreditation', ar: 'الاعتماد' },
    grades: { en: 'Grades', ar: 'المراحل' },
    gradesValue: { en: 'KG to Grade 12', ar: 'من الروضة إلى الصف الثاني عشر' },
    place: { en: 'Al Azra, Sharjah', ar: 'العزرة، الشارقة' },
  },
}

export const schedule = {
  kicker: { en: 'Schedule', ar: 'الجدول' },
  title: { en: 'Subjects, stage by stage', ar: 'المواد، مرحلة بمرحلة' },
  body: {
    en: 'The school has not yet supplied its subject list for this site. The table keeps a place for it.',
    ar: 'لم تزوّدنا المدرسة بعد بقائمة موادها لهذا الموقع، ويحفظ الجدول مكانها.',
  },
  cols: [
    { en: 'Stage', ar: 'المرحلة' },
    { en: 'Subjects', ar: 'المواد' },
    { en: 'Languages of teaching', ar: 'لغات التدريس' },
  ] satisfies Text[],
  rows: [
    { en: 'Kindergarten', ar: 'رياض الأطفال' },
    { en: 'Grades 1 to 12', ar: 'الصفوف من ١ إلى ١٢' },
  ] satisfies Text[],
  missing: { en: 'To be supplied by the school', ar: 'تُضاف عند استلامها من المدرسة' },
  official: { en: 'Curriculum page on the school’s current website', ar: 'صفحة المنهاج على موقع المدرسة الحالي' },
}

export const cognia = {
  title: { en: 'Measured against international benchmarks', ar: 'وفق المعايير الدولية' },
  body: {
    en: 'Nibras Al Iman American Private School is proudly accredited by Cognia, the recognized American accreditation body, ensuring that our educational standards meet international benchmarks of quality and excellence.',
    ar: 'تفخر مدرسة نبراس الإيمان الأمريكية الخاصة باعتمادها من Cognia، هيئة الاعتماد الأمريكية المعترف بها، بما يضمن أن معاييرنا التعليمية تلبّي المعايير الدولية للجودة والتميّز.',
  },
  more: { en: 'More about the school', ar: 'المزيد عن المدرسة' },
}
