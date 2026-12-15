import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import type { Lang } from './content'
import { LangContext } from './lang'
import { ThemeProvider } from './components/ThemeButton'
import { Header } from './components/Header'
import { Footer } from './components/Sections'

function initialLang(): Lang {
  try {
    return localStorage.getItem('lang') === 'ar' ? 'ar' : 'en'
  } catch {
    return 'en'
  }
}

/** The frame every page shares: language, header and footer. */
export function Shell({ children }: { children: ReactNode }) {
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

  // The page is drawn after the browser looks for #section in the address, so go there once it exists.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (!id) return
    // Jump without the smooth scroll, and again once images have loaded and moved things.
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    // A timer, not requestAnimationFrame: frames never come in a tab opened in the background.
    const timer = setTimeout(go)
    if (document.readyState !== 'complete') window.addEventListener('load', go, { once: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('load', go)
    }
  }, [])

  return (
    <LangContext value={lang}>
      <ThemeProvider>
        <Header onToggleLang={() => setLang(lang === 'en' ? 'ar' : 'en')} />
        <main id="main">{children}</main>
        <Footer />
      </ThemeProvider>
    </LangContext>
  )
}
