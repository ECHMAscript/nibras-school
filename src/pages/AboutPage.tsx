import { about, links, school, sectionHref, ui, values, valuesIntro } from '../content'
import { useLang } from '../lang'
import { Icon, LineIcon } from '../components/Art'
import { Lantern } from '../components/Lantern'
import { Placeholder } from '../components/Placeholder'
import { Shell } from '../Shell'
import { beam, facts, lexicon, principal, story, together } from './aboutText'

/** About: the school is named after a lamp, so a lantern lights the page as it is read. */
export function AboutPage() {
  return (
    <Shell>
      <Lexicon />
      <Story />
      <Beam />
      <Index />
      <Letter />
      <Together />
    </Shell>
  )
}

/** A dictionary entry for the school's name. */
function Lexicon() {
  const { t } = useLang()
  return (
    <section className="lexicon">
      <div className="wrap lexicon-grid">
        <h1>
          <span className="kicker">{t(lexicon.kicker)}</span>{' '}
          <span className="lexicon-word" lang="ar">نبراس</span>
        </h1>
        <div className="lexicon-entry">
          <p className="lexicon-say">
            <span>{t(lexicon.say)}</span>
            <i>{t(lexicon.kind)}</i>
          </p>
          <ol className="lexicon-senses">
            {lexicon.senses.map((sense) => <li key={sense.en}>{t(sense)}</li>)}
          </ol>
          <p className="lexicon-lede">{t(lexicon.lede)}</p>
        </div>
      </div>
      <dl className="wrap facts">
        {facts.map((fact) => (
          <div key={fact.label.en}>
            <dt>{t(fact.label)}</dt>
            <dd>{t(fact.value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/** The school's own story, read beside a lantern that brightens as the reader goes. */
function Story() {
  const { t } = useLang()
  return (
    <section className="story" aria-labelledby="story-title">
      <div className="wrap story-grid">
        <div className="lamp-column">
          <figure className="lamp-stage">
            <div className="lamp-glow" />
            <Lantern />
            <figcaption>{t(story.lamp)}</figcaption>
          </figure>
        </div>
        <div className="story-text">
          <h2 id="story-title">{t(story.title)}</h2>
          {story.parts.map((part, i) => (
            <div key={part.label.en} className={i === 0 ? 'story-part first' : 'story-part'}>
              <h3>{t(part.label)}</h3>
              <p>{t(part.body)}</p>
              {i === 2 && (
                <ul className="whole-child">
                  {story.whole.map((item) => <li key={item.en}>{t(item)}</li>)}
                </ul>
              )}
            </div>
          ))}
          <div className="story-part seal">
            <span className="seal-star" aria-hidden="true"><LineIcon name="commitment" /></span>
            <div>
              <h3>{t(story.cognia.label)}</h3>
              <p>{t(story.cognia.body)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Vision and mission, under the lamp's beam. */
function Beam() {
  const { t } = useLang()
  return (
    <section className="beam" aria-labelledby="vision-title">
      <div className="wrap">
        <h2 id="vision-title" className="kicker">{t(about.visionTitle)}</h2>
        <p className="beam-vision">{t(about.vision)}</p>
        <div className="beam-mission">
          <h2 className="kicker">{t(about.missionTitle)}</h2>
          <p>{t(about.mission)}</p>
        </div>
      </div>
    </section>
  )
}

/** The six values as a manuscript index, numbered in Arabic numerals. */
function Index() {
  const { t } = useLang()
  return (
    <section className="index" aria-labelledby="values-title">
      <div className="wrap index-grid">
        <header>
          <p className="kicker">{t(beam.values)}</p>
          <h2 id="values-title">{t(valuesIntro.title)}</h2>
        </header>
        <ol>
          {values.map((value, i) => (
            <li key={value.icon}>
              <span className="index-num" aria-hidden="true">
                <span lang="ar">{beam.numbers[i]}</span>
                <small>{String(i + 1).padStart(2, '0')}</small>
              </span>
              <div>
                <h3>{t(value.title)}</h3>
                <p>{t(value.body)}</p>
              </div>
              <LineIcon name={value.icon} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** The principal's letter: waiting for the school's own words. */
function Letter() {
  const { t } = useLang()
  return (
    <section className="letter-section" aria-labelledby="letter-title">
      <div className="wrap">
        <article className="letter">
          <p className="kicker">{t(principal.kicker)}</p>
          <h2 id="letter-title">{t(principal.title)}</h2>
          <Placeholder>
            <p>{t(principal.body)}</p>
          </Placeholder>
          <Placeholder className="small">
            <p>{t(principal.sign)}</p>
          </Placeholder>
          <p className="letter-school">{t(school)}</p>
        </article>
      </div>
    </section>
  )
}

/** Educators, parents and students: the circle the school's text ends on. */
function Together() {
  const { t } = useLang()
  return (
    <section className="together" aria-labelledby="together-title">
      <div className="wrap together-grid">
        <ul className="circle" aria-label={t(together.title)}>
          {together.circle.map((who) => <li key={who.en}>{t(who)}</li>)}
        </ul>
        <div>
          <h2 id="together-title">{t(together.title)}</h2>
          <p>{t(together.body)}</p>
          <div className="actions">
            <a className="btn btn-main" href={sectionHref('admissions')}>{t(together.admissions)} <Icon name="arrow" /></a>
            <a className="btn btn-white" href={sectionHref('contact')}>{t(together.contact)}</a>
            <a className="text-link" href={links.register}>{t(ui.applyNow)} <Icon name="arrow" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
