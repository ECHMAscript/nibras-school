import { useRef, useState } from 'react'
import { galleryIntro, links, photos, ui } from '../content'
import { useLang } from '../lang'
import { Icon } from './Art'

export function Gallery() {
  const { lang, t } = useLang()
  const strip = useRef<HTMLUListElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [shown, setShown] = useState(0)

  const ahead = lang === 'ar' ? -1 : 1
  const scroll = (by: number) => strip.current!.scrollBy({ left: by * ahead * strip.current!.clientWidth * 0.75, behavior: 'smooth' })
  const turn = (by: number) => setShown((shown + by + photos.length) % photos.length)

  return (
    <section id="gallery" className="gallery">
      <div className="wrap">
        <div className="gallery-head">
          <h2>{t(galleryIntro.title)}</h2>
          <a className="text-link" href={links.albums}>{t(galleryIntro.all)} <Icon name="arrow" /></a>
        </div>
        <div className="strip-frame">
          <button className="strip-arrow flip" aria-label={t(ui.previous)} onClick={() => scroll(-1)}><Icon name="chevron" /></button>
          <ul className="strip" ref={strip}>
            {photos.map((photo, i) => (
              <li key={photo.src}>
                <button
                  aria-label={`${t(ui.opens)}: ${t(photo.caption)}`}
                  onClick={() => {
                    setShown(i)
                    dialog.current!.showModal()
                  }}
                >
                  <img src={photo.src} alt="" loading="lazy" style={{ objectPosition: photo.focus }} />
                  <span>{t(photo.caption)}</span>
                </button>
              </li>
            ))}
          </ul>
          <button className="strip-arrow" aria-label={t(ui.next)} onClick={() => scroll(1)}><Icon name="chevron" /></button>
        </div>
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={t(photos[shown].caption)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') turn(ahead)
          if (e.key === 'ArrowLeft') turn(-ahead)
        }}
      >
        <img src={photos[shown].src} alt={t(photos[shown].caption)} />
        <div className="lightbox-bar">
          <button className="round flip" aria-label={t(ui.previous)} onClick={() => turn(-1)}><Icon name="arrow" /></button>
          <p aria-live="polite">{t(photos[shown].caption)}</p>
          <button className="round" aria-label={t(ui.next)} onClick={() => turn(1)}><Icon name="arrow" /></button>
          <button className="round" aria-label={t(ui.close)} onClick={() => dialog.current!.close()}><Icon name="close" /></button>
        </div>
      </dialog>
    </section>
  )
}
