import { useEffect, useState } from 'react'
import logo from '../assets/logo.png'
import { links, nav, school, ui } from '../content'
import { useLang } from '../lang'
import { Icon } from './Art'

export function Header({ onToggleLang }: { onToggleLang: () => void }) {
  const { lang, t } = useLang()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="header">
      <a className="skip" href="#main">{t(ui.skip)}</a>
      <div className="wrap header-row">
        <a className="brand" href="#main" aria-label={t(ui.home)}>
          <img src={logo} width="177" height="225" alt="" />
          <span>
            <span className="brand-ar" lang="ar">{school.ar}</span>
            <span className="brand-en" lang="en">{school.en}</span>
          </span>
        </a>
        <nav id="nav" className={open ? 'nav open' : 'nav'} aria-label={t(ui.menu)}>
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>{t(item.label)}</a>
          ))}
          <a className="nav-portal" href={links.portal}>{t(ui.portal)}</a>
        </nav>
        <div className="header-actions">
          <button className="lang" onClick={onToggleLang} lang={lang === 'en' ? 'ar' : 'en'}>
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
          <a className="btn btn-red" href={links.register}>{t(ui.register)}</a>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="nav"
            aria-label={t(open ? ui.close : ui.menu)}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  )
}
