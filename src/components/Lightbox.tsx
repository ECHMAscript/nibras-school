import { useEffect, useRef } from 'react'
import { ui, type PhotoItem } from '../content'
import { useLang } from '../lang'
import { Icon } from './Art'
import { Photo } from './Photo'

interface Props {
  photos: PhotoItem[]
  /** The photo on show, or null when closed. */
  shown: number | null
  onShow: (index: number | null) => void
}

export function Lightbox({ photos, shown, onShow }: Props) {
  const { lang, t } = useLang()
  const dialog = useRef<HTMLDialogElement>(null)
  const photo = shown === null ? null : photos[shown]
  const ahead = lang === 'ar' ? -1 : 1
  const turn = (by: number) => shown !== null && onShow((shown + by + photos.length) % photos.length)

  useEffect(() => {
    const el = dialog.current!
    if (photo && !el.open) el.showModal()
    if (!photo && el.open) el.close()
  }, [photo])

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label={photo ? t(photo.caption) : undefined}
      onClose={() => onShow(null)}
      onClick={(e) => e.target === dialog.current && onShow(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') turn(ahead)
        if (e.key === 'ArrowLeft') turn(-ahead)
      }}
    >
      {photo && (
        <>
          <Photo key={photo.src} src={photo.src} alt={t(photo.caption)} />
          <div className="lightbox-bar">
            <button className="round flip" aria-label={t(ui.previous)} onClick={() => turn(-1)}><Icon name="chevron" /></button>
            <p aria-live="polite">{t(photo.caption)}</p>
            <button className="round" aria-label={t(ui.next)} onClick={() => turn(1)}><Icon name="chevron" /></button>
            <button className="round" aria-label={t(ui.close)} onClick={() => onShow(null)}><Icon name="close" /></button>
          </div>
        </>
      )}
    </dialog>
  )
}
