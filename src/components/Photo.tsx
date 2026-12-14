import { useState, type ComponentProps } from 'react'

/** An image that shows the school's star pattern if the photo cannot load. */
export function Photo({ className = '', ...props }: ComponentProps<'img'>) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span className={`photo-missing ${className}`} role={props.alt ? 'img' : undefined} aria-label={props.alt || undefined} />
  return <img {...props} className={className || undefined} onError={() => setFailed(true)} />
}
