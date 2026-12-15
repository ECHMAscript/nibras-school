import { useEffect, useRef, useState } from 'react'
import logo from '../assets/logo.jpg'
import { builtPages, homeHref, links, nav, page, school, sectionHref, ui } from '../content'
import { useLang } from '../lang'
import { Icon } from './Art'
import { ThemeButton } from './ThemeButton'

export function Header({ onToggleLang }: { onToggleLang: () => void }) {
  const { lang, t } = useLang()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [active, setActive] = useState<string>(page)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Underline the section crossing the middle of the window.
  useEffect(() => {
    if (page !== 'home') return
    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          setActive((was) => (e.isIntersecting ? e.target.id : was === e.target.id ? '' : was)),
        ),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    nav.forEach(({ id }) => {
      // A nav item for a page of its own is not a section here.
      const el = builtPages.has(id) ? null : document.getElementById(id)
      if (el) spy.observe(el)
    })
    return () => spy.disconnect()
  }, [])

  return (
    <header className="header">
      <a className="skip" href="#main">{t(ui.skip)}</a>
      <div className="wrap header-grid">
        <a className="brand" href={homeHref} aria-label={t(ui.home)}>
          <img src={logo} width="177" height="225" alt="" />
          <span>
            <span className="brand-ar" lang="ar">{school.ar}</span>
            <span className="brand-en" lang="en">{school.en}</span>
          </span>
        </a>
        <div className="header-tools">
          <ThemeButton />
          <button className="lang" onClick={onToggleLang} lang={lang === 'en' ? 'ar' : 'en'}>
            <Icon name="globe" /> {lang === 'en' ? 'العربية' : 'English'}
          </button>
          <a className="portal" href={links.portal}><Icon name="person" /> {t(ui.portal)}</a>
          <button
            ref={menuButton}
            className="menu-btn"
            aria-expanded={open}
            aria-controls="nav"
            aria-label={t(open ? ui.close : ui.menu)}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
        <nav id="nav" className={open ? 'nav open' : 'nav'} aria-label={t(ui.menu)}>
          {nav.map((item) => (
            <a
              key={item.id}
              className={active === item.id ? 'active' : undefined}
              aria-current={active === item.id ? (item.id === page ? 'page' : 'true') : undefined}
              href={sectionHref(item.id)}
              onClick={() => setOpen(false)}
            >
              {t(item.label)}
            </a>
          ))}
          <a className="nav-portal" href={links.portal}>{t(ui.portal)}</a>
          <ThemeButton />
          <span className="nav-cta">
            <a className="pill pill-gold" href={links.register}>{t(ui.apply)}</a>
            <a className="pill pill-brand" href={links.map}>{t(ui.visit)}</a>
          </span>
        </nav>
      </div>
    </header>
  )
}
