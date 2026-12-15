import { useState } from 'react'
import { galleryCover, galleryPage, links, photos, topics, ui, type Topic } from './content'
import { useLang } from './lang'
import { Icon, Rosette } from './components/Art'
import { Lightbox } from './components/Lightbox'
import { Photo } from './components/Photo'
import { Theatre } from './components/Videos'
import { Shell } from './Shell'

// How wide each mosaic tile's photo can need to be, allowing for landscape photos cropped into tall tiles.
const tileSizes = {
  normal: '(max-width: 560px) 50vw, 400px',
  wide: '(max-width: 560px) 100vw, 640px',
  tall: '(max-width: 560px) 100vw, 840px',
  big: '(max-width: 560px) 100vw, 840px',
}

export function GalleryPage() {
  return (
    <Shell>
      <Opening />
      <section id="films" className="cinema-hall">
        <div className="wrap"><Theatre dock /></div>
      </section>
      <Photographs />
    </Shell>
  )
}

function Opening() {
  const { t } = useLang()
  return (
    <section className="opening">
      <div className="opening-block"><Rosette /></div>
      <Photo className="opening-photo" src={galleryCover} alt={t(galleryPage.cover)} style={{ objectPosition: '50% 50%' }} />
      <div className="wrap opening-copy">
        <h1>{t(galleryPage.title)}</h1>
        <div>
          <p>{t(galleryPage.body)}</p>
          <div className="actions">
            <a className="btn btn-brand" href="#films">{t(galleryPage.watch)} <Icon name="play" /></a>
            <a className="btn btn-white" href="#photos">{t(galleryPage.browse)}</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Photographs() {
  const { t } = useLang()
  const [topic, setTopic] = useState<Topic | 'all'>('all')
  const [shown, setShown] = useState<number | null>(null)
  const list = topic === 'all' ? photos : photos.filter((photo) => photo.topic === topic)

  return (
    <section id="photos" className="photographs">
      <div className="wrap">
        <div className="photographs-head">
          <h2>{t(galleryPage.photos)}</h2>
          <div className="filters" role="group" aria-label={t(galleryPage.filter)}>
            {topics.map((item) => (
              <button key={item.id} aria-pressed={topic === item.id} onClick={() => setTopic(item.id)}>{t(item.label)}</button>
            ))}
          </div>
        </div>
        <ul className="mosaic" key={topic}>
          {list.map((photo, i) => (
            <li key={photo.src} className={photo.size}>
              <button aria-label={`${t(ui.opens)}: ${t(photo.caption)}`} onClick={() => setShown(i)}>
                <Photo src={photo.src} alt="" loading="lazy" sizes={tileSizes[photo.size ?? 'normal']} style={{ objectPosition: photo.focus }} />
                <span>{t(photo.caption)}</span>
              </button>
            </li>
          ))}
          <li className="invite wide">
            <h3>{t(galleryPage.inviteTitle)}</h3>
            <p>{t(galleryPage.inviteBody)}</p>
            <a className="btn btn-gold" href={links.map}>{t(ui.visitSchool)} <Icon name="arrow" /></a>
          </li>
        </ul>
        <p className="credit">{t(galleryPage.credit)}</p>
      </div>
      <Lightbox photos={list} shown={shown} onShow={setShown} />
    </section>
  )
}
