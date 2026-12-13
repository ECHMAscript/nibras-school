import logo from '../assets/logo.png'
import { about, admissions, contact, footer, links, nav, school, steps, ui, values, valuesIntro } from '../content'
import { useLang } from '../lang'
import { Icon, Lantern, Skyline, ValueIcon } from './Art'

export function About() {
  const { t } = useLang()
  return (
    <section id="about" className="about">
      <div className="wrap about-grid">
        <div className="about-intro">
          <Lantern className="swing" />
          <h2>{t(about.title)}</h2>
          <p>{t(about.body)}</p>
        </div>
        <div className="about-vision">
          <h3>{t(about.visionTitle)}</h3>
          <p className="vision">{t(about.vision)}</p>
          <h3>{t(about.missionTitle)}</h3>
          <p>{t(about.mission)}</p>
        </div>
      </div>
    </section>
  )
}

export function Values() {
  const { t } = useLang()
  return (
    <section id="values" className="values">
      <div className="wrap">
        <h2>{t(valuesIntro.title)}</h2>
        <ul className="values-grid">
          {values.map((value) => (
            <li key={value.icon}>
              <ValueIcon name={value.icon} />
              <h3>{t(value.title)}</h3>
              <p>{t(value.body)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Admissions() {
  const { t } = useLang()
  return (
    <section id="admissions" className="admissions">
      <div className="wrap">
        <h2>{t(admissions.title)}</h2>
        <ol className="steps">
          {steps.map((step) => (
            <li key={step.title.en}>
              <h3>{t(step.title)}</h3>
              <p>{t(step.body)}</p>
            </li>
          ))}
        </ol>
        <div className="actions">
          <a className="btn btn-red" href={links.register}>{t(ui.registerChild)}</a>
          <a className="btn btn-line dark" href={links.documents}>{t(admissions.documents)}</a>
        </div>
      </div>
      <Skyline />
    </section>
  )
}

export function Footer() {
  const { t } = useLang()
  const socials = ['instagram', 'youtube', 'facebook'] as const
  return (
    <footer id="contact" className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <img src={logo} width="177" height="225" alt="" />
          <p>
            <span className="brand-ar" lang="ar">{school.ar}</span>
            <span className="brand-en" lang="en">{school.en}</span>
          </p>
        </div>
        <div>
          <h2>{t(footer.contact)}</h2>
          <ul>
            {contact.phones.map((phone) => (
              <li key={phone}><a dir="ltr" href={`tel:+971${phone.replace(/\D/g, '').slice(1)}`}>{phone}</a></li>
            ))}
            <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a href={links.map}>{t(footer.address)}</a></li>
          </ul>
        </div>
        <div>
          <h2>{t(footer.explore)}</h2>
          <ul>
            {nav.slice(0, 5).map((item) => (
              <li key={item.id}><a href={`#${item.id}`}>{t(item.label)}</a></li>
            ))}
            <li><a href={links.portal}>{t(ui.portal)}</a></li>
          </ul>
        </div>
        <div>
          <h2>{t(footer.follow)}</h2>
          <div className="socials">
            {socials.map((name) => (
              <a key={name} className="round" href={links[name]} aria-label={name[0].toUpperCase() + name.slice(1)}><Icon name={name} /></a>
            ))}
          </div>
        </div>
      </div>
      <p className="wrap rights">© {new Date().getFullYear()} {t(school)}. {t(footer.rights)}</p>
      <div className="sadu" aria-hidden="true" />
    </footer>
  )
}
