import { pageHref } from '../content'
import { useLang } from '../lang'
import { Icon } from '../components/Art'
import { Shell } from '../Shell'
import { board, careers, introduce, why } from './careersText'

/** Careers: an open arched door, and a departures board waiting for the school's vacancies. */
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

/** A split-flap board. Until the school supplies vacancies it spells out exactly that, and nothing more. */
function Board() {
  const { t } = useLang()
  const words = t(board.status).split(' ')
  return (
    <section id="vacancies" className="board" aria-labelledby="board-title">
      <div className="wrap">
        <h2 id="board-title">{t(board.title)}</h2>
        <div className="flaps">
          <p className="visually-hidden">{t(board.status)}</p>
          <div className="flap-row" aria-hidden="true">
            {words.map((word, i) => (
              <span key={i} className="flap" style={{ animationDelay: `${0.1 + i * 0.12}s` }}>{word}</span>
            ))}
          </div>
          {[0, 1].map((row) => (
            <div key={row} className="flap-row blank" aria-hidden="true">
              {[0, 1, 2, 3].map((tile) => <span key={tile} className="flap" />)}
            </div>
          ))}
        </div>
        <p className="board-note">{t(board.note)}</p>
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
