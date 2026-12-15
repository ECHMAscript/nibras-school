import { useRef, useState, type CSSProperties } from 'react'
import { galleryHref, galleryIntro, photos, ui } from '../content'
import { useLang } from '../lang'
import { Icon } from './Art'
import { Lightbox } from './Lightbox'
import { Photo } from './Photo'

const dial = photos.filter((photo) => photo.dial)
const STEP = 360 / dial.length

/** Lines joining every third photo, which draws an eight-point star. */
const starPath =
  dial
    .map((_, i) => {
      const a = ((i * 3 * STEP - 90) * Math.PI) / 180
      return `${i ? 'L' : 'M'}${(Math.cos(a) * 205).toFixed(1)} ${(Math.sin(a) * 205).toFixed(1)}`
    })
    .join('') + 'Z'

/**
 * School life on an astrolabe, the star-finding instrument perfected in the
 * Islamic world. Choosing a photo turns the dial and brings it to the centre.
 */
export function Astrolabe() {
  const { t } = useLang()
  // Counts every step either way, so the dial always takes the short way round.
  const [step, setStep] = useState(0)
  const [shown, setShown] = useState<number | null>(null)
  const active = ((step % dial.length) + dial.length) % dial.length
  // The centre shows one photo at a time: fetch it and its two neighbours, and keep any already fetched.
  const fetched = useRef(new Set<number>()).current
  for (const by of [-1, 0, 1]) fetched.add((active + by + dial.length) % dial.length)

  const pick = (i: number) => {
    let by = (i - active + dial.length) % dial.length
    if (by > dial.length / 2) by -= dial.length
    setStep(step + by)
  }

  return (
    <section id="gallery" className="life">
      <div className="wrap life-grid">
        <div className="life-copy">
          <h2>{t(galleryIntro.title)}</h2>
          <p>{t(galleryIntro.body)}</p>
          <div className="life-now">
            <p className="life-count" dir="ltr"><strong>{String(active + 1).padStart(2, '0')}</strong> / {String(dial.length).padStart(2, '0')}</p>
            <p className="life-caption" aria-live="polite" key={active}>{t(dial[active].caption)}</p>
          </div>
          <div className="life-actions">
            <button className="round flip" aria-label={t(ui.previous)} onClick={() => setStep(step - 1)}><Icon name="chevron" /></button>
            <button className="round" aria-label={t(ui.next)} onClick={() => setStep(step + 1)}><Icon name="chevron" /></button>
            <a className="btn btn-gold" href={galleryHref}>{t(galleryIntro.open)} <Icon name="arrow" /></a>
          </div>
        </div>

        <div className="astrolabe" style={{ '--turn': `${-step * STEP}deg` } as CSSProperties}>
          <svg viewBox="-300 -300 600 600" aria-hidden="true">
            <g className="dial-outer">
              <circle r="290" />
              <circle r="268" />
              <circle className="ticks" r="279" pathLength="720" />
              <circle className="ticks major" r="279" pathLength="720" />
            </g>
            <g className="dial-inner">
              <circle r="205" />
              <path d={starPath} />
              <circle r="150" strokeDasharray="2 7" />
            </g>
            <path className="pointer" d="M0-296l9-16h-18z" />
          </svg>
          <button className="dial-centre" aria-label={`${t(ui.opens)}: ${t(dial[active].caption)}`} onClick={() => setShown(active)}>
            {dial.map((photo, i) => (
              <Photo key={photo.src} className={i === active ? 'on' : ''} src={fetched.has(i) ? photo.src : undefined} alt="" loading="lazy" sizes="(max-width: 860px) 66vw, 450px" style={{ objectPosition: photo.focus }} />
            ))}
          </button>
          <ul className="dial-photos">
            {dial.map((photo, i) => (
              <li key={photo.src} style={{ '--at': `${i * STEP}deg` } as CSSProperties}>
                <button className={i === active ? 'on' : undefined} aria-label={t(photo.caption)} aria-current={i === active} onClick={() => pick(i)}>
                  <Photo src={photo.src} alt="" loading="lazy" sizes="(max-width: 860px) 27vw, 190px" style={{ objectPosition: photo.focus }} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Lightbox photos={dial} shown={shown} onShow={setShown} />
    </section>
  )
}
