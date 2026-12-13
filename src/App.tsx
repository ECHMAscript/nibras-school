import { useLayoutEffect, useState } from 'react'
import type { Lang } from './content'
import { LangContext } from './lang'
import { ArchDefs } from './components/Art'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About, Admissions, Footer, Values } from './components/Sections'
import { Gallery } from './components/Gallery'
import { Videos } from './components/Videos'

function initialLang(): Lang {
  try {
    return localStorage.getItem('lang') === 'ar' ? 'ar' : 'en'
  } catch {
    return 'en'
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang)

  // Before paint, so a returning Arabic reader never sees a left-to-right flash.
  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem('lang', lang)
    } catch {
      // Storage can be blocked; the toggle still works for this visit.
    }
  }, [lang])

  return (
    <LangContext value={lang}>
      <ArchDefs />
      <Header onToggleLang={() => setLang(lang === 'en' ? 'ar' : 'en')} />
      <main id="main">
        <Hero />
        <div className="sadu" aria-hidden="true" />
        <About />
        <Values />
        <Gallery />
        <Videos />
        <Admissions />
      </main>
      <Footer />
    </LangContext>
  )
}
