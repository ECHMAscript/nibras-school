// The small part of the YouTube IFrame API that our player uses.
export interface YTPlayer {
  playVideo(): void
  pauseVideo(): void
  seekTo(seconds: number, allowSeekAhead: boolean): void
  getCurrentTime(): number
  getDuration(): number
  setPlaybackRate(rate: number): void
  mute(): void
  unMute(): void
  setVolume(volume: number): void
  cueVideoById(id: string): void
  loadVideoById(id: string): void
  destroy(): void
}

export const YTState = { ENDED: 0, PLAYING: 1, PAUSED: 2, BUFFERING: 3 } as const

interface YTApi {
  Player: new (
    el: HTMLElement,
    options: {
      host?: string
      videoId: string
      width: string
      height: string
      playerVars: Record<string, string | number>
      events: {
        onReady: () => void
        onStateChange: (e: { data: number }) => void
        onError: () => void
      }
    },
  ) => YTPlayer
}

declare global {
  interface Window {
    YT?: YTApi
    onYouTubeIframeAPIReady?: () => void
  }
}

let api: Promise<YTApi> | undefined

export function loadYouTube(): Promise<YTApi> {
  api ??= new Promise((resolve, reject) => {
    if (window.YT?.Player) return resolve(window.YT)
    window.onYouTubeIframeAPIReady = () => resolve(window.YT!)
    const script = document.createElement('script')
    script.src = 'https://www.youtube.com/iframe_api'
    script.onerror = () => {
      api = undefined
      reject(new Error('YouTube API failed to load'))
    }
    document.head.append(script)
  })
  return api
}
