import 'server-only'

// กำหนดประเภทของภาษาที่เรารองรับ
export type Locale = 'th' | 'en' | 'zh'

const dictionaries = {
  th: () => import('@/dictionaries/th.json').then((module) => module.default),
  en: () => import('@/dictionaries/en.json').then((module) => module.default),
  zh: () => import('@/dictionaries/zh.json').then((module) => module.default),
}

export const getDictionary = async (locale: Locale) => {
  // ถ้าหาภาษาไม่เจอ ให้ default กลับไปที่ภาษาไทยเสมอ
  return dictionaries[locale]?.() ?? dictionaries.th()
}