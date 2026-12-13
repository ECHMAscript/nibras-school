import { createContext, useContext } from 'react'
import type { Lang, Text } from './content'

export const LangContext = createContext<Lang>('en')

/** Returns the current language and a picker for bilingual text. */
export function useLang() {
  const lang = useContext(LangContext)
  return { lang, t: (text: Text) => text[lang] }
}

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
