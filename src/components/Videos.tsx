import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { videoIntro, videoUi, videos } from '../content'
import { prefersReducedMotion, useLang } from '../lang'
import { loadYouTube, YTState, type YTPlayer } from '../youtube'
import { Icon } from './Art'

const SPEEDS = [1, 1.25, 1.5, 2, 0.75]
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
const still = (id: string, size = 'maxresdefault') => `https://i.ytimg.com/vi/${id}/${size}.jpg`

export function HomeVideos() {
  const { t } = useLang()
  return (
    <section id="videos" className="videos">
      <div className="wrap">
        <h2>{t(videoIntro.title)}</h2>
        <Theatre />
      </div>
    </section>
  )
}

/**
 * The film player with its list. With `dock`, a film that is running shrinks
 * into the corner when the page scrolls past it, and returns on the way back.
 */
export function Theatre({ dock = false }: { dock?: boolean }) {
  const { t } = useLang()
  const slot = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const mount = useRef<HTMLDivElement>(null)
  const player = useRef<YTPlayer | null>(null)
  const ready = useRef(false)
  const wanted = useRef(false)
  const chosen = useRef(0)
  const idle = useRef(0)
  const wasQuiet = useRef(false)
  const from = useRef<DOMRect | null>(null)
  const live = useRef(false)
  const dismissed = useRef(false)
  const warm = useRef(() => {})
  const [near, setNear] = useState(false)
  const [index, setIndex] = useState(0)
  const [state, setState] = useState<'idle' | 'loading' | 'playing' | 'paused' | 'error'>('idle')
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(80)
  const [muted, setMuted] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [full, setFull] = useState(false)
  const [quiet, setQuiet] = useState(false)
  const [docked, setDocked] = useState(false)

  const playing = state === 'playing'
  const video = videos[index]
  const length = duration || video.seconds
  live.current = playing || state === 'loading'

  // YouTube's player weighs about a megabyte, so it is built only when a visitor reaches for it
  // (pointer over the film, focus or touch), and the cover photo only loads as the film nears the screen.
  useEffect(() => {
    let gone = false
    let started = false
    const host = mount.current!
    const build = async () => {
      if (started) return
      started = true
      try {
        const YT = await loadYouTube()
        if (gone) return
        const target = document.createElement('div')
        host.replaceChildren(target)
        player.current = new YT.Player(target, {
          host: 'https://www.youtube-nocookie.com',
          videoId: videos[chosen.current].id,
          width: '100%',
          height: '100%',
          playerVars: { controls: 0, disablekb: 1, fs: 0, rel: 0, playsinline: 1, iv_load_policy: 3, origin: location.origin },
          events: {
            onReady: () => {
              ready.current = true
              // YouTube's own frame is hidden from keyboard users; our controls replace it.
              host.querySelector('iframe')?.setAttribute('tabindex', '-1')
              player.current?.setVolume(80)
              if (wanted.current) player.current?.loadVideoById(videos[chosen.current].id)
            },
            onStateChange: ({ data }) => {
              if (data === YTState.PLAYING) {
                setState('playing')
                setDuration(player.current!.getDuration())
              } else if (data === YTState.BUFFERING) setState((s) => (s === 'playing' ? s : 'loading'))
              else if (data === YTState.PAUSED) setState('paused')
              else if (data === YTState.ENDED) {
                setState('idle')
                setTime(0)
              }
            },
            onError: () => setState('error'),
          },
        })
      } catch {
        if (!gone) setState('error')
      }
    }
    warm.current = () => void build()
    const approach = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        approach.disconnect()
        setNear(true)
      },
      { rootMargin: '600px' },
    )
    approach.observe(slot.current!)
    return () => {
      gone = true
      approach.disconnect()
      ready.current = false
      player.current?.destroy()
      player.current = null
    }
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setTime(player.current?.getCurrentTime() ?? 0), 250)
    return () => clearInterval(timer)
  }, [playing])

  // The controls fade once a film is running and nobody is using them.
  const wake = () => {
    setQuiet(false)
    clearTimeout(idle.current)
    idle.current = window.setTimeout(() => setQuiet(true), 2600)
  }
  useEffect(() => {
    if (playing) wake()
    return () => clearTimeout(idle.current)
  }, [playing])

  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === frame.current)
    const onKey = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && setFull(false)
    document.addEventListener('fullscreenchange', onChange)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('fullscreenchange', onChange)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    if (!dock) return
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (document.fullscreenElement) return
        const passed = entry.intersectionRatio < 0.35 && entry.boundingClientRect.top < 0
        if (!passed) dismissed.current = false
        if (passed && (!live.current || dismissed.current)) return
        from.current = frame.current!.getBoundingClientRect()
        setDocked(passed)
      },
      { threshold: [0, 0.35, 0.6] },
    )
    seen.observe(slot.current!)
    return () => seen.disconnect()
  }, [dock])

  // Glide between the large player and the corner.
  useLayoutEffect(() => {
    const a = from.current
    from.current = null
    if (!a || prefersReducedMotion()) return
    const b = frame.current!.getBoundingClientRect()
    if (Math.abs(a.x - b.x) < 2 && Math.abs(a.width - b.width) < 2) return
    frame.current!.animate(
      [
        { transformOrigin: '0 0', transform: `translate(${a.x - b.x}px, ${a.y - b.y}px) scale(${a.width / b.width})` },
        { transformOrigin: '0 0', transform: 'none' },
      ],
      { duration: 520, easing: 'cubic-bezier(.2, .8, .2, 1)' },
    )
  }, [docked])

  const toggle = () => {
    if (playing) return player.current?.pauseVideo()
    warm.current()
    wanted.current = true
    if (state !== 'paused') setState('loading')
    if (ready.current) player.current?.playVideo()
  }

  const choose = (i: number) => {
    if (i === index) return toggle()
    warm.current()
    chosen.current = i
    wanted.current = true
    setIndex(i)
    setTime(0)
    setDuration(0)
    setState('loading')
    if (ready.current) player.current?.loadVideoById(videos[i].id)
  }

  const seek = (to: number) => {
    if (!duration) return
    const next = Math.min(Math.max(to, 0), duration - 1)
    setTime(next)
    player.current?.seekTo(next, true)
  }

  const changeVolume = (value: number) => {
    setVolume(value)
    setMuted(value === 0)
    player.current?.setVolume(value)
    if (value > 0) player.current?.unMute()
  }

  const toggleMute = () => {
    if (muted && volume === 0) return changeVolume(60)
    if (muted) player.current?.unMute()
    else player.current?.mute()
    setMuted(!muted)
  }

  const nextSpeed = () => {
    const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]
    setSpeed(next)
    player.current?.setPlaybackRate(next)
  }

  const toggleFull = () => {
    if (document.fullscreenElement) return void document.exitFullscreen()
    // iPhone has no element full screen, so the frame fills the window instead.
    if (!full && frame.current?.requestFullscreen) return void frame.current.requestFullscreen().catch(() => setFull(true))
    setFull(!full)
  }

  const closeMini = () => {
    dismissed.current = true
    player.current?.pauseVideo()
    setDocked(false)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    wake()
    if (e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).matches('input')) return
    const actions: Record<string, () => void> = {
      k: toggle,
      m: toggleMute,
      f: toggleFull,
      ArrowLeft: () => seek(time - 10),
      ArrowRight: () => seek(time + 10),
    }
    const action = actions[e.key]
    if (!action) return
    e.preventDefault()
    action()
  }

  const fill = (percent: number) => ({ '--fill': `${percent}%` }) as CSSProperties
  const look = ['player', state, full && 'full', docked && 'docked', playing && quiet && 'quiet'].filter(Boolean).join(' ')

  return (
    <div className="theatre" onPointerEnter={() => warm.current()} onPointerDown={() => warm.current()} onFocus={() => warm.current()}>
      <div ref={slot} className="player-slot">
        <div
          ref={frame}
          className={look}
          dir="ltr"
          onPointerMove={(e) => e.pointerType === 'mouse' && wake()}
          onPointerDownCapture={(e) => {
            wasQuiet.current = e.pointerType !== 'mouse' && playing && quiet
            wake()
          }}
          onKeyDown={onKeyDown}
        >
          <div ref={mount} className="yt" aria-hidden="true" />
          {/* Our own cover hides YouTube's interface whenever the film is not running. */}
          <div className="cover" style={near ? { backgroundImage: `url(${still(video.id)})` } : undefined} />
          {/* A first touch on a running film only brings the controls back. */}
          <button className="stage" tabIndex={-1} aria-hidden="true" onClick={() => !wasQuiet.current && toggle()} />

          {state === 'error' ? (
            <div className="player-error">
              <p dir="auto">{t(videoUi.error)}</p>
              <a className="btn btn-gold" href={`https://youtu.be/${video.id}`}>{t(videoUi.onYoutube)}</a>
            </div>
          ) : (
            <div className="hud">
              <div className="hud-top">
                <button className="glass hud-speed" aria-label={`${t(videoUi.speed)}: ${speed}×`} onClick={nextSpeed}>{speed}×</button>
                <span className="glass hud-sound">
                  <input
                    className="range"
                    type="range"
                    min={0}
                    max={100}
                    value={muted ? 0 : volume}
                    aria-label={t(videoUi.volume)}
                    style={fill(muted ? 0 : volume)}
                    onChange={(e) => changeVolume(+e.target.value)}
                  />
                  <button aria-label={t(muted ? videoUi.unmute : videoUi.mute)} onClick={toggleMute}><Icon name={muted ? 'muted' : 'sound'} /></button>
                </span>
                <button className="glass hud-full" aria-label={t(full ? videoUi.exitFull : videoUi.full)} onClick={toggleFull}><Icon name={full ? 'shrink' : 'expand'} /></button>
                <button className="glass hud-dock" aria-label={t(videoUi.return)} onClick={() => slot.current!.scrollIntoView({ block: 'center' })}><Icon name="expand" /></button>
                <button className="glass hud-dock" aria-label={t(videoUi.closeMini)} onClick={closeMini}><Icon name="close" /></button>
              </div>

              <div className="hud-centre">
                <button className="glass skip-ten" aria-label={t(videoUi.back)} disabled={!duration} onClick={() => seek(time - 10)}><Icon name="back" /><span>10</span></button>
                <button className="glass play" aria-label={`${t(playing ? videoUi.pause : videoUi.play)}: ${t(video.title)}`} onClick={toggle}>
                  <svg className="play-dial" viewBox="0 0 100 100" aria-hidden="true">
                    <circle cx="50" cy="50" r="47" pathLength="48" />
                    <circle className="play-progress" cx="50" cy="50" r="47" pathLength="100" strokeDasharray={`${(time / length) * 100} 100`} />
                  </svg>
                  <Icon name={playing ? 'pause' : 'play'} />
                </button>
                <button className="glass skip-ten" aria-label={t(videoUi.forward)} disabled={!duration} onClick={() => seek(time + 10)}><Icon name="forward" /><span>10</span></button>
              </div>

              <div className="hud-foot">
                <p className="hud-title"><strong dir="auto">{t(video.title)}</strong><span dir="auto">{t(videoIntro.kind)}</span></p>
                <p className="hud-time">{clock(time)} / {clock(length)}</p>
                <input
                  className="range seek"
                  type="range"
                  min={0}
                  max={length}
                  step={0.1}
                  value={Math.min(time, length)}
                  disabled={!duration}
                  aria-label={t(videoUi.seek)}
                  aria-valuetext={`${clock(time)} / ${clock(length)}`}
                  style={fill((time / length) * 100)}
                  onChange={(e) => seek(+e.target.value)}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="films">
        <p className="films-head">
          <strong>{videos.length} {t(videoIntro.list)}</strong>
          <span dir="ltr">{clock(videos.reduce((sum, v) => sum + v.seconds, 0))}</span>
        </p>
        <ol>
          {videos.map((item, i) => (
            <li key={item.id}>
              <button className={i === index ? 'on' : undefined} aria-current={i === index} onClick={() => choose(i)}>
                <span className="film-mark">{i === index ? <Icon name={playing ? 'pause' : 'play'} /> : i + 1}</span>
                <img src={still(item.id, 'mqdefault')} alt="" loading="lazy" width="320" height="180" />
                <span className="film-title">{t(item.title)}</span>
                <span className="film-time" dir="ltr">{clock(item.seconds)}</span>
              </button>
            </li>
          ))}
        </ol>
        <a className="films-link" href={`https://youtu.be/${video.id}`}>{t(videoUi.onYoutube)} <Icon name="external" /></a>
      </div>
    </div>
  )
}
