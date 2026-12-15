// Words for the Contact page.
import type { Text } from '../content'

export const contactPage = {
  title: { en: 'Contact us', ar: 'تواصل معنا' },
  lede: { en: 'Call, write or visit. We are in Al Azra, Sharjah.', ar: 'اتصل بنا أو راسلنا أو زرنا في العزرة بالشارقة.' },
  call: { en: 'Call', ar: 'اتصل' },
  landline: { en: 'School landline', ar: 'الهاتف الأرضي' },
  mobile: { en: 'Mobile', ar: 'الجوال' },
  write: { en: 'Email', ar: 'البريد الإلكتروني' },
  visit: { en: 'Visit', ar: 'الزيارة' },
  map: { en: 'Open in Google Maps', ar: 'افتح في خرائط Google' },
  hours: { en: 'Office hours: to be supplied by the school.', ar: 'ساعات الدوام: تُضاف عند استلامها من المدرسة.' },
  follow: { en: 'Follow', ar: 'تابعنا' },
} satisfies Record<string, Text>

export const letter = {
  title: { en: 'Write to the school', ar: 'راسل المدرسة' },
  dear: { en: 'Dear Nibras Al‑Iman,', ar: 'إلى مدرسة نبراس الإيمان،' },
  name1: { en: 'my name is', ar: 'اسمي' },
  name: { en: 'Your name', ar: 'اسمك' },
  about1: { en: 'and I am writing about', ar: 'وأكتب إليكم بخصوص' },
  about: { en: 'Subject', ar: 'الموضوع' },
  reply1: { en: 'Please reply to', ar: 'يُرجى الرد على' },
  reply: { en: 'Your email or phone number', ar: 'بريدك الإلكتروني أو رقم هاتفك' },
  message: { en: 'Your message', ar: 'رسالتك' },
  thanks: { en: 'With thanks,', ar: 'مع الشكر،' },
  cv: { en: 'Email cannot carry attachments from this page: attach your CV in your email app before sending.', ar: 'لا يمكن إرفاق الملفات من هذه الصفحة: أرفق سيرتك الذاتية في تطبيق البريد قبل الإرسال.' },
  send: { en: 'Open in my email app', ar: 'افتح في تطبيق البريد' },
  how: {
    en: 'This opens your own email app with the letter written out, ready to send to',
    ar: 'سيفتح هذا تطبيق البريد لديك والرسالة مكتوبة، جاهزة للإرسال إلى',
  },
  opened: {
    en: 'Your email app should now be open with the message ready. If nothing happened, email us directly at',
    ar: 'يُفترض أن يكون تطبيق البريد قد فُتح والرسالة جاهزة. إن لم يحدث ذلك، راسلنا مباشرة على',
  },
  topics: [
    { en: 'admissions', ar: 'القبول والتسجيل' },
    { en: 'a current student', ar: 'طالب في المدرسة' },
    { en: 'working at the school', ar: 'العمل في المدرسة' },
    { en: 'something else', ar: 'موضوع آخر' },
  ] satisfies Text[],
}

export const shortcuts = {
  title: { en: 'You might be looking for', ar: 'قد تبحث عن' },
  apply: { en: 'How to apply', ar: 'كيف تسجّل' },
  documents: { en: 'Documents to bring', ar: 'المستندات المطلوبة' },
} satisfies Record<string, Text>
