import { useEffect, useState } from 'react'
import { contact, links, school, ui } from '../content'
import { useLang } from '../lang'
import { Icon } from '../components/Art'
import { Shell } from '../Shell'
import { ages, ask, folder, intro, route } from './admissionsText'

/** Admissions: a route to follow and a folder to fill. */
export function AdmissionsPage() {
  return (
    <Shell>
      <Intro />
      <Route />
      <Folder />
      <Ages />
      <Ask />
    </Shell>
  )
}

const digits = (n: number, lang: string) => n.toLocaleString(lang === 'ar' ? 'ar-AE-u-nu-arab' : 'en')

function Intro() {
  const { lang, t } = useLang()
  return (
    <section className="adm-intro">
      <div className="wrap adm-intro-grid">
        <div>
          <h1>{t(intro.title)}</h1>
          <p>{t(intro.lede)}</p>
          <div className="actions">
            <a className="btn btn-main" href={links.register}>{t(ui.applyNow)} <Icon name="arrow" /></a>
          </div>
        </div>
        <nav className="adm-jump" aria-label={t(intro.jump)}>
          <a href="#route"><span>{digits(1, lang)}</span>{t(intro.route)}</a>
          <a href="#folder"><span>{digits(2, lang)}</span>{t(intro.folder)}</a>
          <a href="#ages"><span>{digits(3, lang)}</span>{t(intro.ages)}</a>
        </nav>
      </div>
    </section>
  )
}

/** Five stations on one line; the school's "if" conditions are gates on the line. */
function Route() {
  const { lang, t } = useLang()
  return (
    <section id="route" className="route" aria-labelledby="route-title">
      <div className="wrap">
        <h2 id="route-title">{t(route.title)}</h2>
        <div className="route-track">
        <svg className="sail" viewBox="0 0 40 44" aria-hidden="true"><path d="M20 2C10 14 6 26 8 36h24C30 22 26 12 20 2z" /><path d="M2 38h36l-6 5H8z" /></svg>
        <ol className="route-line">
          {route.steps.map((step, i) => (
            <li key={step.title.en}>
              {step.gate && (
                <p className="gate"><span className="visually-hidden">{t(route.gateLabel)}: </span>{t(step.gate)}</p>
              )}
              <span className="station" aria-hidden="true">{digits(i + 1, lang)}</span>
              <h3>{t(step.title)}</h3>
              <p>{t(step.body)}</p>
              {i === 0 && (
                <a className="text-link" href={links.register}>{t(ui.applyNow)} <Icon name="arrow" /></a>
              )}
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  )
}

const KEY = 'admissions-folder'

function loadTicks(): boolean[] {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    if (Array.isArray(saved)) return folder.docs.map((_, i) => saved[i] === true)
  } catch {
    // Storage can be blocked or hold junk; start with an empty folder.
  }
  return folder.docs.map(() => false)
}

/** The eight documents, each lighting one point of an eight-point star. */
function Folder() {
  const { lang, t } = useLang()
  const [ticks, setTicks] = useState(loadTicks)
  const count = ticks.filter(Boolean).length

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(ticks))
    } catch {
      // The list still works for this visit.
    }
  }, [ticks])

  return (
    <section id="folder" className="folder" aria-labelledby="folder-title">
      <div className="wrap folder-grid">
        <div className="folder-star">
          <Star lit={ticks} label={t(folder.star)} />
          <p className="folder-count" aria-live="polite">
            <strong>{digits(count, lang)}</strong> {t(folder.of)} {digits(ticks.length, lang)} {t(folder.ready)}
            {count === ticks.length && <span>{t(folder.done)}</span>}
          </p>
        </div>
        <div>
          <h2 id="folder-title">{t(folder.title)}</h2>
          <p className="folder-body">{t(folder.body)}</p>
          <ul className="checklist">
            {folder.docs.map((doc, i) => (
              <li key={doc.en}>
                <label>
                  <input
                    type="checkbox"
                    checked={ticks[i]}
                    onChange={(e) => setTicks(ticks.map((tick, j) => (j === i ? e.target.checked : tick)))}
                  />
                  <span className="check-num" aria-hidden="true">{digits(i + 1, lang)}</span>
                  <span>{t(doc)}</span>
                </label>
              </li>
            ))}
          </ul>
          <p className="folder-privacy">{t(folder.privacy)}</p>
          <p className="print-only">
            {t(school)}
            {/* Phone numbers keep their left-to-right order inside Arabic text. */}
            {contact.phones.map((phone) => <span key={phone}> · <bdi dir="ltr">{phone}</bdi></span>)}
            {' · '}<bdi dir="ltr">{contact.email}</bdi>
          </p>
          <div className="actions folder-actions">
            <button className="btn btn-brand" onClick={() => window.print()}>{t(folder.print)}</button>
            <button className="btn btn-white" onClick={() => setTicks(ticks.map(() => false))} disabled={count === 0}>{t(folder.clear)}</button>
            <a className="text-link" href={links.documents}>{t(folder.official)} <Icon name="arrow" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

/** A khatam star cut into eight kites, one per point, around a centre that fills when all are lit. */
function Star({ lit, label }: { lit: boolean[]; label: string }) {
  const R = 100
  const r = (R * Math.cos(Math.PI / 4)) / Math.cos(Math.PI / 8)
  const at = (radius: number, deg: number) => {
    const a = ((deg - 90) * Math.PI) / 180
    return `${(radius * Math.cos(a)).toFixed(2)} ${(radius * Math.sin(a)).toFixed(2)}`
  }
  const all = lit.every(Boolean)
  return (
    <svg className={all ? 'star8 full' : 'star8'} viewBox="-110 -110 220 220" role="img" aria-label={label}>
      {lit.map((on, i) => {
        const a = i * 45
        return <path key={i} className={on ? 'on' : undefined} d={`M0 0L${at(r, a - 22.5)}L${at(R, a)}L${at(r, a + 22.5)}Z`} />
      })}
      <circle className="star8-core" r="34" />
      <path className="star8-tick" d="M-14 0l9 9 19-19" />
    </svg>
  )
}

function Ages() {
  const { lang, t } = useLang()
  return (
    <section id="ages" className="ages" aria-labelledby="ages-title">
      <div className="wrap">
        <div className="ages-head">
          <h2 id="ages-title">{t(ages.title)}</h2>
          <p>{t(ages.body)}</p>
        </div>
        <ol className="ruler" aria-label={t(ages.ageOn)}>
          {ages.grades.map((grade, i) => (
            <li key={grade.en}>
              <span className="ruler-grade">{t(grade)}</span>
              <span className="ruler-age"><strong>{digits(i + 3, lang)}</strong> {i + 3 > 10 ? t(ages.yearsMany) : t(ages.years)}</span>
            </li>
          ))}
          <li className="ruler-later">
            <span className="ruler-grade">{t(ages.later)}</span>
            <span className="ruler-age">{t(ages.ask)}</span>
          </li>
        </ol>
        <p className="ages-note"><Icon name="arrow" /> {t(ages.note)}</p>
      </div>
    </section>
  )
}

function Ask() {
  const { t } = useLang()
  return (
    <section className="adm-ask">
      <div className="wrap adm-ask-grid">
        <div>
          <h2>{t(ask.title)}</h2>
          <p>{t(ask.body)}</p>
        </div>
        <ul>
          {contact.phones.map((phone) => (
            <li key={phone}><a dir="ltr" href={`tel:+971${phone.replace(/\D/g, '').slice(1)}`}>{phone}</a></li>
          ))}
          <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
        </ul>
      </div>
    </section>
  )
}
