import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { links, slides, ui } from '../content'
import { prefersReducedMotion, useLang } from '../lang'
import { ArchLine, Icon, Lantern } from './Art'
import { drawStarRing } from './starRing'

const HOLD = 7000
const SWEEP = 1500

interface Move {
  to: number
  x: number
  y: number
}

export function Hero() {
  const { lang, t } = useLang()
  const [current, setCurrent] = useState(0)
  const [move, setMove] = useState<Move | null>(null)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const [held, setHeld] = useState(false)
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const slideRefs = useRef<(HTMLDivElement | null)[]>([])
  const lamps = useRef<(HTMLButtonElement | null)[]>([])
  const touch = useRef<{ x: number; y: number } | null>(null)

  // Every change starts from the lantern of the slide being lit.
  const go = useCallback(
    (index: number) => {
      const to = (index + slides.length) % slides.length
      if (move || to === current) return
      if (prefersReducedMotion()) return setCurrent(to)
      const box = root.current!.getBoundingClientRect()
      const lamp = lamps.current[to]!.getBoundingClientRect()
      setMove({ to, x: lamp.x - box.x + lamp.width / 2, y: lamp.y - box.y + lamp.height / 2 })
    },
    [current, move],
  )

  useEffect(() => {
    if (!playing || held || move) return
    const timer = setTimeout(() => !document.hidden && go(current + 1), HOLD)
    const onVisible = () => !document.hidden && go(current + 1)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [playing, held, move, current, go])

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
      drawStarRing(ctx, { width, height, x: move.x, y: move.y, radius: r, cell, band })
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
        go(current + (forward ? 1 : -1))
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
            <div className="slide-photo">
              <div className="slide-crop">
                <img src={slide.image} alt={t(slide.alt)} style={{ objectPosition: (lang === 'ar' && slide.focusAr) || slide.focus }} fetchPriority={i === 0 ? 'high' : 'low'} />
              </div>
              <ArchLine half />
            </div>
            <div className="wrap slide-copy">
              <Title>{t(slide.title)}</Title>
              <p>{t(slide.body)}</p>
              <div className="actions">
                <a className="btn btn-gold" href={links.register}>{t(ui.registerChild)}</a>
                <a className="btn btn-line" href="#gallery">{t(ui.seeSchool)}</a>
              </div>
            </div>
          </div>
        )
      })}
      <canvas ref={canvas} className="hero-stars" aria-hidden="true" />
      <div className="hero-controls">
        <div className="wrap">
          <div className="lamps">
            {slides.map((slide, i) => (
              <button
                key={slide.image}
                ref={(el) => void (lamps.current[i] = el)}
                className={i === lit ? 'lamp lit' : 'lamp'}
                aria-label={`${t(ui.slide)} ${i + 1}: ${t(slide.title)}`}
                aria-current={i === lit}
                onClick={() => go(i)}
              >
                <Lantern />
              </button>
            ))}
            <button className="round" aria-label={t(playing ? ui.pauseSlides : ui.playSlides)} onClick={() => setPlaying(!playing)}>
              <Icon name={playing ? 'pause' : 'play'} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
