import { useState, type ComponentProps } from 'react'

// Widths offered to the browser for Unsplash photos; it picks the smallest that fills the box.
const WIDTHS = [200, 320, 480, 640, 900, 1100, 1600]

/** Lists smaller copies of an Unsplash photo, never wider than the one asked for. */
function srcSet(src: string | undefined) {
  if (!src?.startsWith('https://images.unsplash.com/')) return undefined
  const url = new URL(src)
  const max = Number(url.searchParams.get('w')) || 1100
  return WIDTHS.filter((w) => w < max)
    .concat(max)
    .map((w) => {
      url.searchParams.set('w', String(w))
      return `${url} ${w}w`
    })
    .join(', ')
}

/**
 * An image that shows a colour while it loads and the school's star pattern if it cannot load.
 * Pass `sizes` to let the browser fetch a smaller copy of an Unsplash photo.
 */
export function Photo({ className = '', sizes, ...props }: ComponentProps<'img'>) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  if (failed) return <span className={`photo-missing ${className}`} role={props.alt ? 'img' : undefined} aria-label={props.alt || undefined} />
  return (
    <img
      srcSet={sizes ? srcSet(props.src) : undefined}
      sizes={sizes}
      {...props}
      decoding="async"
      className={className || undefined}
      data-loading={loaded ? undefined : ''}
      ref={(img) => void (img?.complete && img.naturalWidth && setLoaded(true))}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
    />
  )
}
