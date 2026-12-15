import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { links, slides, ui } from '../content'
import { prefersReducedMotion, useLang } from '../lang'
import { Icon, Ribbon, Rosette } from './Art'
import { Photo } from './Photo'
import { drawStarRing } from './starRing'

const HOLD = 7000
const SWEEP = 1500

interface Move {
  to: number
  x: number
  y: number
}

export function Hero() {
  const { t } = useLang()
  const [current, setCurrent] = useState(0)
  const [move, setMove] = useState<Move | null>(null)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const [held, setHeld] = useState(false)
  const [onScreen, setOnScreen] = useState(true)
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const slideRefs = useRef<(HTMLDivElement | null)[]>([])
  const stars = useRef<(HTMLButtonElement | null)[]>([])
  const touch = useRef<{ x: number; y: number } | null>(null)
  // Only the first photo loads with the page; each other one loads just before it can be shown.
  const [wanted, setWanted] = useState(() => new Set([0]))
  const want = useCallback((i: number) => setWanted((had) => (had.has(i) ? had : new Set(had).add(i))), [])

  // Every change spreads from the star of the slide being chosen.
  const go = useCallback(
    (index: number) => {
      const to = (index + slides.length) % slides.length
      if (move || to === current) return
      want(to)
      if (prefersReducedMotion()) return setCurrent(to)
      const box = root.current!.getBoundingClientRect()
      const mark = stars.current[to]!.getBoundingClientRect()
      setMove({ to, x: mark.x - box.x + mark.width / 2, y: mark.y - box.y + mark.height / 2 })
    },
    [current, move, want],
  )

  // Once the photo on show has arrived, fetch the one that comes next.
  useEffect(() => {
    const next = () => want((current + 1) % slides.length)
    const shown = slideRefs.current[current]?.querySelector('img')
    if (!shown || shown.complete) return next()
    shown.addEventListener('load', next, { once: true })
    shown.addEventListener('error', next, { once: true })
    return () => {
      shown.removeEventListener('load', next)
      shown.removeEventListener('error', next)
    }
  }, [current, want])

  // Off screen, the carousel waits: no sweep to draw and no photo to fetch that nobody sees.
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
    watch.observe(root.current!)
    return () => watch.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || held || move || !onScreen) return
    const timer = setTimeout(() => !document.hidden && go(current + 1), HOLD)
    const onVisible = () => !document.hidden && go(current + 1)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [playing, held, move, onScreen, current, go])

  useLayoutEffect(() => {
    if (!move) return
    const el = slideRefs.current[move.to]!
    const cv = canvas.current!
    const { width, height } = root.current!.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio, 2)
    cv.width = width * dpr
    cv.height = height * dpr
    const ctx = cv.getContext('2d')!
    ctx.scale(dpr, dpr)
    const reach = Math.hypot(Math.max(move.x, width - move.x), Math.max(move.y, height - move.y))
    const cell = width < 700 ? 44 : 64
    const band = cell * 3.2
    const css = getComputedStyle(document.documentElement)
    const colours = { base: css.getPropertyValue('--brand'), mid: css.getPropertyValue('--brand-mid'), gold: css.getPropertyValue('--gold-light') }
    let frame = 0
    let start = 0

    const clip = (r: number) => {
      el.style.clipPath = `circle(${Math.max(r, 0)}px at ${move.x}px ${move.y}px)`
    }
    const finish = () => {
      el.style.clipPath = ''
      ctx.clearRect(0, 0, width, height)
    }
    const step = (now: number) => {
      start ||= now
      const p = Math.min((now - start) / SWEEP, 1)
      const eased = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2
      const r = -band + eased * (reach + band * 2)
      clip(r)
      drawStarRing(ctx, { width, height, x: move.x, y: move.y, radius: r, cell, band, colours })
      if (p < 1) {
        frame = requestAnimationFrame(step)
      } else {
        finish()
        setCurrent(move.to)
        setMove(null)
      }
    }
    clip(0)
    frame = requestAnimationFrame(step)
    return () => {
      cancelAnimationFrame(frame)
      finish()
    }
  }, [move])

  const lit = move?.to ?? current
  // Once a visitor picks a slide, the carousel stops moving on its own.
  const choose = (index: number) => {
    setPlaying(false)
    go(index)
  }

  return (
    <section
      ref={root}
      className="hero"
      aria-roledescription="carousel"
      aria-label={t(ui.highlights)}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={(e) => setHeld(e.target.matches(':focus-visible'))}
      onBlur={() => setHeld(false)}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        if (!touch.current) return
        const dx = e.changedTouches[0].clientX - touch.current.x
        const dy = e.changedTouches[0].clientY - touch.current.y
        touch.current = null
        if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return
        const forward = document.documentElement.dir === 'rtl' ? dx > 0 : dx < 0
        choose(current + (forward ? 1 : -1))
      }}
    >
      {slides.map((slide, i) => {
        const state = i === move?.to ? 'incoming' : i === current ? 'current' : 'off'
        const Title = i === 0 ? 'h1' : 'h2'
        return (
          <div
            key={slide.image}
            ref={(el) => void (slideRefs.current[i] = el)}
            className={`slide ${state}`}
            aria-hidden={i !== lit}
            inert={i !== lit}
          >
            <Photo className="slide-photo" src={wanted.has(i) ? slide.image : undefined} alt={t(slide.alt)} style={{ objectPosition: slide.focus }} fetchPriority={i === 0 ? 'high' : 'low'} />
            <Rosette />
            <div className="wrap slide-copy">
              <Title>{t(slide.title)}</Title>
              <p>{t(slide.body)}</p>
              <div className="actions">
                <a className="btn btn-gold" href={links.register}>{t(ui.applyNow)} <Icon name="arrow" /></a>
                <a className="btn btn-line" href={links.map}>{t(ui.visitSchool)}</a>
              </div>
            </div>
          </div>
        )
      })}
      <canvas ref={canvas} className="hero-stars" aria-hidden="true" />
      <Ribbon />
      <div className="wrap hero-controls">
        <button className="step flip" aria-label={t(ui.previous)} onClick={() => choose(current - 1)}><Icon name="chevron" /></button>
        {slides.map((slide, i) => (
          <button
            key={slide.image}
            ref={(el) => void (stars.current[i] = el)}
            className={i === lit ? 'star lit' : 'star'}
            aria-label={`${t(ui.slide)} ${i + 1}: ${t(slide.title)}`}
            aria-current={i === lit}
            onClick={() => choose(i)}
          />
        ))}
        <button className="step" aria-label={t(ui.next)} onClick={() => choose(current + 1)}><Icon name="chevron" /></button>
      </div>
    </section>
  )
}
