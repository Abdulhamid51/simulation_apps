export type Lang = 'uz' | 'ru' | 'en'
export const LANGS: Lang[] = ['uz', 'ru', 'en']

/** Uch tildagi matn. Barcha simulyatsiya matnlari shu ko'rinishda bo'ladi. */
export type L = Record<Lang, string>
/** Foydalanuvchi yozgan matn (string) yoki tayyor uch tilli matn. */
export type Text = string | L

export const l = (uz: string, ru: string, en: string): L => ({ uz, ru, en })
export const tx = (text: Text, lang: Lang) => (typeof text === 'string' ? text : text[lang])
