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

function Doorway() {
  const { t } = useLang()
  return (
    <section className="doorway">
      <div className="wrap">
        <div className="arch">
          <svg className="arch-line" viewBox="0 0 400 520" preserveAspectRatio="none" aria-hidden="true">
            <path d="M6 520V250C6 120 110 40 200 6c90 34 194 114 194 244v270" />
            <path d="M22 520V254C22 134 118 60 200 24c82 36 178 110 178 230v266" />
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
const SPRING = 30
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
                const mail = `mailto:${contact.email}?subject=${encodeURIComponent(`${t(board.subject)}: ${t(role.title)}`)}`
                return (
                  <li key={role.title.en} className="role">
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
          {!vacancies.length && <p className="ledger-note">{t(board.note)}</p>}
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
