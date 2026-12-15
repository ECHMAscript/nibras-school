import { links } from '../content'
import { useLang } from '../lang'
import { Icon } from '../components/Art'
import { Placeholder } from '../components/Placeholder'
import { Shell } from '../Shell'
import { colonnade, plan } from './curriculumText'

const digits = (n: number, lang: string) => n.toLocaleString(lang === 'ar' ? 'ar-AE-u-nu-arab' : 'en', { minimumIntegerDigits: 2 })

/** Curriculum: the school's four strands drawn as rooms around a courtyard, on a blueprint sheet. */
export function CurriculumPage() {
  return (
    <Shell>
      <Blueprint />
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
            {plan.rooms.map((room, i) => (
              <div key={room.en} className={`bp-room r${i + 1}`}>
                <span className="bp-tag">{t(plan.room)} {digits(i + 1, lang)}</span>
                <h2>{t(room)}</h2>
                <span className="bp-door" aria-hidden="true" />
              </div>
            ))}
          </div>
          <figcaption className="bp-block">
            <dl>
              <div className="bp-school"><dt className="visually-hidden">{t(block.drawing)}</dt><dd>{t(block.school)}</dd></div>
              <div><dt>{t(block.curriculum)}</dt><dd>{t(block.american)}</dd></div>
              <div><dt>{t(block.grades)}</dt><dd>{t(block.gradesValue)}</dd></div>
              <div><dt>{t(block.accredited)}</dt><dd>Cognia</dd></div>
            </dl>
            <p>{t(plan.caption)}</p>
            <svg className="bp-north" viewBox="-20 -24 40 48" aria-hidden="true">
              <circle r="16" />
              <path d="M0-22 6 8 0 3-6 8z" />
              <text y="21">{t({ en: 'N', ar: 'ش' })}</text>
            </svg>
          </figcaption>
        </figure>
        <Colonnade />
      </div>
    </section>
  )
}

/** KG1 to Grade 12 as a colonnade of arches, with the one thing the school still has to supply. */
function Colonnade() {
  const { lang, t } = useLang()
  const arches = [...colonnade.kg.map((kg) => t(kg)), ...Array.from({ length: 12 }, (_, i) => (i + 1).toLocaleString(lang === 'ar' ? 'ar-AE-u-nu-arab' : 'en'))]
  return (
    <div className="colonnade">
      <h2 className="kicker">{t(colonnade.title)}</h2>
      <ol aria-label={t(colonnade.label)}>
        {arches.map((label, i) => (
          <li key={i} className={i < 2 ? 'kg' : undefined}>
            {i === 2 && <span className="visually-hidden">{t(colonnade.grade)} </span>}
            {label}
          </li>
        ))}
      </ol>
      <p className="colonnade-legend">{t(colonnade.legend)}</p>
      <Placeholder className="on-dark small">
        <p>{t(colonnade.missing)}</p>
      </Placeholder>
      <a className="text-link" href={links.curriculum}>{t(colonnade.official)} <Icon name="external" /></a>
    </div>
  )
}
