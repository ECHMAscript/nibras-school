import { useState, type FormEvent } from 'react'
import logo from '../assets/logo.png'
import { contact, footer, links, pageHref, ui } from '../content'
import { useLang } from '../lang'
import { Icon } from '../components/Art'
import { Placeholder } from '../components/Placeholder'
import { Shell } from '../Shell'
import { contactPage, letter, shortcuts } from './contactText'

/** Contact: every way to reach the school beside a letter that writes itself. */
export function ContactPage() {
  return (
    <Shell>
      <section className="post" aria-labelledby="contact-title">
        <div className="wrap post-grid">
          <Channels />
          <Letter />
        </div>
      </section>
      <Shortcuts />
    </Shell>
  )
}

const tel = (phone: string) => `tel:+971${phone.replace(/\D/g, '').slice(1)}`

function Channels() {
  const { t } = useLang()
  const socials = ['instagram', 'youtube', 'facebook'] as const
  return (
    <div className="channels">
      <h1 id="contact-title">{t(contactPage.title)}</h1>
      <p className="channels-lede">{t(contactPage.lede)}</p>
      <dl>
        <div>
          <dt>{t(contactPage.call)}</dt>
          {contact.phones.map((phone) => (
            <dd key={phone}>
              <a className="dial" href={tel(phone)}>
                <span dir="ltr">{phone}</span>
                <small>{t(phone.startsWith('06') ? contactPage.landline : contactPage.mobile)}</small>
              </a>
            </dd>
          ))}
        </div>
        <div>
          <dt>{t(contactPage.write)}</dt>
          <dd><a className="dial" href={`mailto:${contact.email}`}><span>{contact.email}</span></a></dd>
        </div>
        <div>
          <dt>{t(contactPage.visit)}</dt>
          <dd>
            <a className="dial" href={links.map}>
              <span>{t(footer.address)}</span>
              <small>{t(contactPage.map)} <Icon name="external" /></small>
            </a>
          </dd>
        </div>
        <div>
          <dt>{t(contactPage.follow)}</dt>
          <dd className="channel-socials">
            {socials.map((name) => (
              <a key={name} href={links[name]} aria-label={name[0].toUpperCase() + name.slice(1)}><Icon name={name} /></a>
            ))}
            <a className="channel-portal" href={links.portal}><Icon name="person" /> {t(ui.portal)}</a>
          </dd>
        </div>
      </dl>
      <Placeholder className="small on-dark"><p>{t(contactPage.hours)}</p></Placeholder>
    </div>
  )
}

/**
 * There is no server behind this site yet, so the form does not post anywhere:
 * sending it builds a mailto: link and opens the visitor's own email app with the
 * letter filled in, addressed to the school. Swap handleSubmit for a real request
 * once the school has a form backend.
 */
function Letter() {
  const { t } = useLang()
  const [name, setName] = useState('')
  // ?topic=careers (from the Careers page) starts the letter on that subject.
  const [topic, setTopic] = useState(() => (new URLSearchParams(location.search).get('topic') === 'careers' ? 2 : 0))
  const [reply, setReply] = useState('')
  const [message, setMessage] = useState('')
  const [opened, setOpened] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const topicText = t(letter.topics[topic])
    const subject = `${topicText[0].toUpperCase()}${topicText.slice(1)}: ${name.trim()}`
    const body = `${t(letter.dear)}\n\n${message.trim()}\n\n${t(letter.thanks)}\n${name.trim()}\n${t(letter.reply1)}: ${reply.trim()}`
    // Mail apps expect CRLF line breaks in a mailto body.
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body).replace(/%0A/g, '%0D%0A')}`
    setOpened(true)
  }

  return (
    <form className="letter-form" onSubmit={handleSubmit} aria-labelledby="letter-form-title">
      <span className="stamp" aria-hidden="true"><img src={logo} alt="" width="177" height="225" /></span>
      <h2 id="letter-form-title" className="kicker">{t(letter.title)}</h2>
      <p className="lines">
        <span className="dear">{t(letter.dear)}</span>{' '}
        {t(letter.name1)}{' '}
        <label className="blank">
          <span className="visually-hidden">{t(letter.name)}</span>
          <input required pattern=".*\S.*" autoComplete="name" placeholder={t(letter.name)} value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <span className="punct">{t({ en: ',', ar: '،' })}</span> {t(letter.about1)}{' '}
        <label className="blank">
          <span className="visually-hidden">{t(letter.about)}</span>
          <select value={topic} onChange={(e) => setTopic(Number(e.target.value))}>
            {letter.topics.map((item, i) => <option key={item.en} value={i}>{t(item)}</option>)}
          </select>
        </label>
        <span className="punct">.</span> {t(letter.reply1)}{' '}
        <label className="blank wide">
          <span className="visually-hidden">{t(letter.reply)}</span>
          <input required pattern=".*\S.*" autoComplete="email" placeholder={t(letter.reply)} value={reply} onChange={(e) => setReply(e.target.value)} />
        </label>
        <span className="punct">.</span>
      </p>
      <label className="message">
        <span className="visually-hidden">{t(letter.message)}</span>
        <textarea required rows={6} maxLength={1200} placeholder={t(letter.message)} value={message} onChange={(e) => {
          setMessage(e.target.value)
          // Spaces alone are not a message.
          e.target.setCustomValidity(e.target.value.trim() ? '' : t(letter.message))
        }} />
      </label>
      {topic === 2 && <p className="cv-note"><Icon name="arrow" /> {t(letter.cv)}</p>}
      <p className="sign">{t(letter.thanks)}<br /><span>{name || '…'}</span></p>
      <div className="letter-send">
        <button className="btn btn-main" type="submit">{t(letter.send)} <Icon name="arrow" /></button>
        <p aria-live="polite">
          {opened ? t(letter.opened) : t(letter.how)}{' '}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>.
        </p>
      </div>
    </form>
  )
}

function Shortcuts() {
  const { t } = useLang()
  const items = [
    { href: pageHref('admissions'), label: shortcuts.apply },
    { href: `${pageHref('admissions')}#folder`, label: shortcuts.documents },
    { href: links.portal, label: ui.portal },
  ]
  return (
    <section className="shortcuts">
      <div className="wrap shortcuts-grid">
        <h2>{t(shortcuts.title)}</h2>
        <ul>
          {items.map((item) => (
            <li key={item.href}><a href={item.href}>{t(item.label)} <Icon name="arrow" /></a></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
