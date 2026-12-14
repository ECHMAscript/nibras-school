// Testing only. Remove once the client has picked a theme (see README).
import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react'
import { useLang } from '../lang'

type Theme = 'green' | 'blue'
const COLOURS: Record<Theme, string> = { green: '#0a3a33', blue: '#0a2a48' }

const ThemeContext = createContext<{ theme: Theme; swap: () => void }>({ theme: 'green', swap: () => {} })

/** A link can choose the theme with ?theme=blue; otherwise the last choice is kept. */
function initialTheme(): Theme {
  const asked = new URLSearchParams(location.search).get('theme')
  if (asked === 'blue' || asked === 'green') return asked
  try {
    return localStorage.getItem('theme') === 'blue' ? 'blue' : 'green'
  } catch {
    return 'green'
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(initialTheme)

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLOURS[theme])
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Storage can be blocked; the button still works for this visit.
    }
  }, [theme])

  const swap = () => {
    // Drop ?theme= so a refresh keeps the button's choice rather than the link's.
    const url = new URL(location.href)
    url.searchParams.delete('theme')
    history.replaceState(null, '', url)
    setTheme(theme === 'green' ? 'blue' : 'green')
  }

  return <ThemeContext value={{ theme, swap }}>{children}</ThemeContext>
}

export function ThemeButton() {
  const { theme, swap } = useContext(ThemeContext)
  const { t } = useLang()
  const other = theme === 'green' ? 'blue' : 'green'
  const label = { blue: { en: 'Blue theme', ar: 'التصميم الأزرق' }, green: { en: 'Green theme', ar: 'التصميم الأخضر' } }
  return (
    <button className="theme-btn" onClick={swap}>
      <span style={{ background: COLOURS[other] }} /> {t(label[other])}
    </button>
  )
}
