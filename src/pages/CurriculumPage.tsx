import { links, pageHref } from '../content'
import { useLang } from '../lang'
import { Icon } from '../components/Art'
import { Placeholder } from '../components/Placeholder'
import { Shell } from '../Shell'
import { cognia, plan, schedule } from './curriculumText'

const digits = (n: number, lang: string) => n.toLocaleString(lang === 'ar' ? 'ar-AE-u-nu-arab' : 'en', { minimumIntegerDigits: 2 })

/** Curriculum: the school's four strands drawn as rooms around a courtyard, on a blueprint sheet. */
export function CurriculumPage() {
  return (
    <Shell>
      <Blueprint />
      <Schedule />
    </Shell>
  )
}

function Blueprint() {
  const { lang, t } = useLang()
  const { block } = plan
  return (
    <section className="blueprint" aria-labelledby="curriculum-title">
      <div className="wrap">
        <header className="bp-head">
          <p className="kicker">{t(plan.sheet)}</p>
          <h1 id="curriculum-title">{t(plan.title)}</h1>
          <p>{t(plan.lede)}</p>
        </header>

        <figure className="bp-sheet">
          {/* A dimension line: the width of the building is the span of the school. */}
          <div className="bp-dimension" aria-hidden="true">
            <span>{t(plan.span)}</span>
            <span>{t(plan.spanEnd)}</span>
          </div>
          <div className="bp-plan">
            {plan.rooms.map((room, i) => (
              <div key={room.en} className={`bp-room r${i + 1}`}>
                <span className="bp-tag">{t(plan.room)} {digits(i + 1, lang)}</span>
                <h2>{t(room)}</h2>
                <span className="bp-door" aria-hidden="true" />
              </div>
            ))}
            <div className="bp-court">
              <span className="bp-tag">{t(plan.courtLabel)}</span>
              <svg className="bp-fountain" viewBox="-50 -50 100 100" aria-hidden="true">
                <circle r="46" />
                <circle r="30" />
                <path d="M-21-21h42v42h-42zM0-30 30 0 0 30-30 0z" />
                <circle r="6" />
              </svg>
              <h2>{t(plan.court)}</h2>
              <ul>
                {plan.focuses.map((focus) => <li key={focus.en}>{t(focus)}</li>)}
              </ul>
            </div>
          </div>
          <figcaption className="bp-block">
            <dl>
              <div className="bp-school"><dt className="visually-hidden">{t(block.school)}</dt><dd>{t(block.school)}</dd></div>
              <div><dt>{t(block.curriculum)}</dt><dd>{t(block.american)}</dd></div>
              <div><dt>{t(block.grades)}</dt><dd>{t(block.gradesValue)}</dd></div>
              <div><dt>{t(block.accredited)}</dt><dd>Cognia</dd></div>
            </dl>
            <p>{t(plan.caption)}</p>
            <svg className="bp-north" viewBox="-20 -24 40 48" aria-hidden="true">
              <circle r="16" />
              <path d="M0-22 6 8 0 3-6 8z" />
              <text y="21">N</text>
            </svg>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function Schedule() {
  const { t } = useLang()
  return (
    <section className="schedule" aria-labelledby="schedule-title">
      <div className="wrap schedule-grid">
        <div>
          <p className="kicker">{t(schedule.kicker)}</p>
          <h2 id="schedule-title">{t(schedule.title)}</h2>
          <p className="schedule-body">{t(schedule.body)}</p>
          <Placeholder>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>{schedule.cols.map((col) => <th key={col.en} scope="col">{t(col)}</th>)}</tr>
                </thead>
                <tbody>
                  {schedule.rows.map((row) => (
                    <tr key={row.en}>
                      <th scope="row">{t(row)}</th>
                      <td data-label={t(schedule.cols[1])}>{t(schedule.missing)}</td>
                      <td data-label={t(schedule.cols[2])}>{t(schedule.missing)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Placeholder>
          <a className="text-link" href={links.curriculum}>{t(schedule.official)} <Icon name="external" /></a>
        </div>
        <aside className="benchmark">
          <svg className="benchmark-star" viewBox="-50 -50 100 100" aria-hidden="true">
            <path d="M-35-35h70v70h-70zM0-49.5 49.5 0 0 49.5-49.5 0z" />
          </svg>
          <h2>{t(cognia.title)}</h2>
          <p>{t(cognia.body)}</p>
          <a className="btn btn-white" href={pageHref('about')}>{t(cognia.more)} <Icon name="arrow" /></a>
        </aside>
      </div>
    </section>
  )
}
