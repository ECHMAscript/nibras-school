import { useEffect, useRef, useState } from 'react'
import { contact, pageHref } from '../content'
import { useLang } from '../lang'
import { Icon } from '../components/Art'
import { Shell } from '../Shell'
import { board, careers, introduce, vacancies, why } from './careersText'

const placeholderTag = { en: 'Placeholder', ar: 'محتوى مؤقت' }

/** Careers: an open arched door, and a ledger of roles waiting for the school's vacancies. */
export function CareersPage() {
  return (
    <Shell>
      <Doorway />
      <Board />
      <Why />
    </Shell>
  )
}

/*
 * The doorway. Its two gold lines and the dark leaf inside them are three pointed arches drawn
 * about the same two centres, so they stay exactly parallel. The drawing keeps one scale: when
 * the doorway is taller than 400 by 520 (on a phone), its straight sides grow, the curves do not.
 */
const R = 250
const SPRING_Y = 250
const archPath = (inset: number, bottom: number) => {
  const r = R - inset
  const apex = Math.round((SPRING_Y - Math.sqrt(r * r - (R - 194) ** 2)) * 1000) / 1000
  return `M${6 + inset} ${bottom}V${SPRING_Y}A${r} ${r} 0 0 1 200 ${apex}A${r} ${r} 0 0 1 ${394 - inset} ${SPRING_Y}V${bottom}`
}
const LATTICE = 'M18 18h36v36H18zM36 10.5 61.5 36 36 61.5 10.5 36zM36 0v10.5M36 61.5V72M0 36h10.5M61.5 36H72M0 0l18 18M72 0 54 18M0 72l18-18M72 72 54 54M27 27h18v18H27zM36 23.3 48.7 36 36 48.7 23.3 36z'

function Doorway() {
  const { t } = useLang()
  const box = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(520)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => {
      const { width, height: h } = entry.contentRect
      if (width) setHeight(Math.max(SPRING_Y + 40, Math.round((400 * h) / width)))
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <section className="doorway">
      <div className="wrap">
        <div className="arch" ref={box}>
          <svg className="arch-art" viewBox={`0 0 400 ${height}`} aria-hidden="true">
            <defs>
              <pattern id="arch-lattice" patternUnits="userSpaceOnUse" x="182" y={SPRING_Y - 18} width="36" height="36">
                <path d={LATTICE} transform="scale(.5)" />
              </pattern>
              <radialGradient id="arch-glow" cx=".5" cy="1" r=".7">
                <stop offset="0" className="glow-in" />
                <stop offset=".85" className="glow-out" />
              </radialGradient>
            </defs>
            <path className="arch-leaf" d={`${archPath(30, height)}z`} />
            <path className="arch-pattern" d={`${archPath(30, height)}z`} fill="url(#arch-lattice)" />
            <path className="arch-glow" d={`${archPath(30, height)}z`} fill="url(#arch-glow)" />
            <path className="arch-line" d={archPath(0, height)} />
            <path className="arch-line" d={archPath(16, height)} />
          </svg>
          <div className="arch-inner">
            <p className="kicker">{t(careers.kicker)}</p>
            <h1>{t(careers.title)}</h1>
            <p>{t(careers.lede)}</p>
            <a className="btn btn-gold" href="#vacancies">{t(careers.see)} <Icon name="arrow" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

/*
 * The vacancies ledger. Every role is a row headed by its own small arched door, the same
 * pointed arch as the doorway at the top of the page. The arch is equilateral: each side is
 * an arc whose radius is the span, centred on the opposite springing point.
 */
const SPAN = 36
const SPRING = 34
const APEX = Math.round((SPRING - (SPAN * Math.sqrt(3)) / 2) * 1000) / 1000
const door = `M2 52V${SPRING}A${SPAN} ${SPAN} 0 0 1 20 ${APEX}A${SPAN} ${SPAN} 0 0 1 38 ${SPRING}V52z`

function Door({ label, open = true }: { label?: string; open?: boolean }) {
  return (
    <svg className={open ? 'door' : 'door unlit'} viewBox="0 0 40 54" aria-hidden="true">
      <path d={door} />
      {label && <text x="20" y="42">{label}</text>}
    </svg>
  )
}

/** Roles whose closing date has passed are dropped, so the ledger never shows a stale post. */
const today = new Date().toISOString().slice(0, 10)
const open = vacancies.filter((role) => !role.closes || role.closes >= today)

function Board() {
  const { lang, t } = useLang()
  const columns = [board.role, board.stage, board.type, board.apply]
  return (
    <section id="vacancies" className="board" aria-labelledby="board-title">
      <div className="wrap">
        <div className="ledger">
          <header className="ledger-head">
            <p className="kicker">{t(board.kicker)}</p>
            <h2 id="board-title">{t(board.title)}</h2>
          </header>
          <div className="ledger-cols" aria-hidden="true">
            {columns.map((col) => <span key={col.en}>{t(col)}</span>)}
          </div>
          {open.length > 0 ? (
            <ol className="roles">
              {open.map((role, i) => {
                const mail = `mailto:${contact.email}?subject=${encodeURIComponent(`${t(board.subject)}: ${t(role.title)}`)}&body=${encodeURIComponent(t(board.cv))}`
                return (
                  <li key={`${i}-${role.title.en}`} className="role">
                    <Door label={(i + 1).toLocaleString(lang === 'ar' ? 'ar-AE-u-nu-arab' : 'en')} />
                    <h3>{t(role.title)}</h3>
                    <dl>
                      <div><dt>{t(board.stage)}</dt><dd>{t(role.stage)}</dd></div>
                      <div><dt>{t(board.type)}</dt><dd>{t(role.type)}</dd></div>
                      <div>
                        <dt>{t(board.apply)}</dt>
                        <dd>
                          <a className="text-link" href={role.applyUrl ?? mail}>
                            {t(role.applyUrl ? board.applyOnline : board.applyEmail)} <Icon name="arrow" />
                          </a>
                        </dd>
                      </div>
                    </dl>
                  </li>
                )
              })}
            </ol>
          ) : (
            <div className="roles empty">
              <div className="role unsupplied">
                <Door open={false} />
                <p>{t(vacancies.length ? board.noneOpen : board.status)}</p>
                {!vacancies.length && <span className="placeholder-tag">{t(placeholderTag)}</span>}
              </div>
              {/* Ruled lines where roles will go: drawn, not filled in. */}
              {!vacancies.length && [0, 1].map((row) => (
                <div key={row} className="role ghost" aria-hidden="true">
                  <Door open={false} />
                  <span /><span /><span /><span />
                </div>
              ))}
            </div>
          )}
          {vacancies.length ? (
            <p className="ledger-note">{t(board.byEmail)} <a href={`mailto:${contact.email}`}>{contact.email}</a></p>
          ) : (
            <p className="ledger-note">{t(board.note)}</p>
          )}
        </div>
      </div>
    </section>
  )
}

function Why() {
  const { t } = useLang()
  return (
    <section className="why" aria-labelledby="why-title">
      <div className="wrap why-grid">
        <div>
          <h2 id="why-title">{t(why.title)}</h2>
          <dl>
            {why.items.map((item) => (
              <div key={item.label.en}>
                <dt>{t(item.label)}</dt>
                <dd>{t(item.body)}</dd>
              </div>
            ))}
          </dl>
          <a className="text-link" href={pageHref('about')}>{t(why.values)} <Icon name="arrow" /></a>
        </div>
        <aside className="introduce">
          <h2>{t(introduce.title)}</h2>
          <p>{t(introduce.body)}</p>
          <a className="btn btn-main" href={`${pageHref('contact')}?topic=careers`}>{t(introduce.write)} <Icon name="arrow" /></a>
        </aside>
      </div>
    </section>
  )
}
