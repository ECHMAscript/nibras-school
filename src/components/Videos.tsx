import { useEffect, useRef, useState } from 'react'
import { videoIntro, videoUi, videos } from '../content'
import { useLang } from '../lang'
import { loadYouTube, YTState, type YTPlayer } from '../youtube'
import { Icon } from './Art'

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
const still = (id: string, size = 'maxresdefault') => `https://i.ytimg.com/vi/${id}/${size}.jpg`

export function Videos() {
  const { t } = useLang()
  const frame = useRef<HTMLDivElement>(null)
  const mount = useRef<HTMLDivElement>(null)
  const player = useRef<YTPlayer | null>(null)
  const ready = useRef(false)
  const wanted = useRef(false)
  const chosen = useRef(0)
  const [index, setIndex] = useState(0)
  const [state, setState] = useState<'idle' | 'loading' | 'playing' | 'paused' | 'error'>('idle')
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(80)
  const [muted, setMuted] = useState(false)
  const [full, setFull] = useState(false)

  // Build the player just before it scrolls into view, so a click can start it at once.
  useEffect(() => {
    let gone = false
    const host = mount.current!
    const build = async () => {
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
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        near.disconnect()
        void build()
      },
      { rootMargin: '600px' },
    )
    near.observe(frame.current!)
    return () => {
      gone = true
      near.disconnect()
      ready.current = false
      player.current?.destroy()
      player.current = null
    }
  }, [])

  useEffect(() => {
    if (state !== 'playing') return
    const timer = setInterval(() => setTime(player.current?.getCurrentTime() ?? 0), 250)
    return () => clearInterval(timer)
  }, [state])

  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === frame.current)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setFull(false)
    document.addEventListener('fullscreenchange', onChange)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('fullscreenchange', onChange)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const toggle = () => {
    if (state === 'playing') return player.current?.pauseVideo()
    wanted.current = true
    if (state !== 'paused') setState('loading')
    if (ready.current) player.current?.playVideo()
  }

  const choose = (i: number) => {
    if (i === index) return toggle()
    chosen.current = i
    wanted.current = true
    setIndex(i)
    setTime(0)
    setDuration(0)
    setState('loading')
    if (ready.current) player.current?.loadVideoById(videos[i].id)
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

  const toggleFull = () => {
    if (document.fullscreenElement) return void document.exitFullscreen()
    // iPhone has no element full screen, so the frame fills the window instead.
    if (!full && frame.current?.requestFullscreen) return void frame.current.requestFullscreen().catch(() => setFull(true))
    setFull(!full)
  }

  const playing = state === 'playing'
  const video = videos[index]

  return (
    <section id="videos" className="videos">
      <div className="wrap">
        <div className="cinema">
          <h2>{t(videoIntro.title)}</h2>
          <div ref={frame} className={full ? 'player full' : 'player'}>
            <div className="screen">
              <div ref={mount} className="yt" aria-hidden="true" />
              {/* Our own cover hides YouTube's interface whenever the film is not running. */}
              <div className={playing ? 'cover gone' : 'cover'} style={{ backgroundImage: `url(${still(video.id)})` }} />
              {state === 'error' ? (
                <div className="player-error">
                  <p>{t(videoUi.error)}</p>
                  <a className="btn btn-gold" href={`https://youtu.be/${video.id}`}>{t(videoUi.onYoutube)}</a>
                </div>
              ) : (
                <button className={`stage ${state}`} aria-label={`${t(playing ? videoUi.pause : videoUi.play)}: ${t(video.title)}`} onClick={toggle}>
                  <span className="play-star"><Icon name="play" /></span>
                </button>
              )}
            </div>
            <div className="controls" dir="ltr">
              <button aria-label={t(playing ? videoUi.pause : videoUi.play)} onClick={toggle}><Icon name={playing ? 'pause' : 'play'} /></button>
              <span className="time">{clock(time)}</span>
              <input
                className="range seek"
                type="range"
                min={0}
                max={duration || 1}
                step={0.1}
                value={Math.min(time, duration || 1)}
                disabled={!duration}
                aria-label={t(videoUi.seek)}
                aria-valuetext={`${clock(time)} / ${clock(duration)}`}
                style={{ '--fill': `${duration ? (time / duration) * 100 : 0}%` } as React.CSSProperties}
                onChange={(e) => {
                  setTime(+e.target.value)
                  player.current?.seekTo(+e.target.value, true)
                }}
              />
              <span className="time">{clock(duration)}</span>
              <button aria-label={t(muted ? videoUi.unmute : videoUi.mute)} onClick={toggleMute}><Icon name={muted ? 'muted' : 'sound'} /></button>
              <input
                className="range volume"
                type="range"
                min={0}
                max={100}
                value={muted ? 0 : volume}
                aria-label={t(videoUi.volume)}
                style={{ '--fill': `${muted ? 0 : volume}%` } as React.CSSProperties}
                onChange={(e) => changeVolume(+e.target.value)}
              />
              <button aria-label={t(full ? videoUi.exitFull : videoUi.full)} onClick={toggleFull}><Icon name={full ? 'shrink' : 'expand'} /></button>
            </div>
          </div>
          <h3 className="playlist-title">{t(videoIntro.more)}</h3>
          <ul className="playlist">
            {videos.map((item, i) => (
              <li key={item.id}>
                <button className={i === index ? 'on' : ''} aria-current={i === index} onClick={() => choose(i)}>
                  <img src={still(item.id, 'mqdefault')} alt="" loading="lazy" width="320" height="180" />
                  <span>{t(item.title)}</span>
                  <Icon name="arrow" />
                </button>
              </li>
            ))}
            <li><a className="text-link" href={`https://youtu.be/${video.id}`}>{t(videoUi.onYoutube)} <Icon name="arrow" /></a></li>
          </ul>
        </div>
      </div>
    </section>
  )
}
