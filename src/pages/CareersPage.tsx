import { pageHref } from '../content'
import { useLang } from '../lang'
import { Icon } from '../components/Art'
import { Placeholder } from '../components/Placeholder'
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

/** A split-flap board: each tile flips into place. */
function Board() {
  const { t } = useLang()
  const cells = [board.role, board.stage, board.status]
  return (
    <section id="vacancies" className="board" aria-labelledby="board-title">
      <div className="wrap">
        <h2 id="board-title">{t(board.title)}</h2>
        <Placeholder className="on-dark board-frame">
          <table className="flaps">
            <thead>
              <tr>{board.cols.map((col) => <th key={col.en} scope="col">{t(col)}</th>)}</tr>
            </thead>
            <tbody>
              <tr>
                {cells.map((cell, i) => (
                  <td key={cell.en} data-label={t(board.cols[i])}>
                    <span className="flap" style={{ animationDelay: `${0.15 + i * 0.18}s` }}>{t(cell)}</span>
                  </td>
                ))}
              </tr>
              {[0, 1].map((row) => (
                <tr key={row} className="blank-row" aria-hidden="true">
                  {cells.map((cell) => <td key={cell.en}><span className="flap" /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="board-note">{t(board.note)}</p>
        </Placeholder>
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
