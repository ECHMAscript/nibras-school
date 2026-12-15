import logo from '../assets/logo.jpg'
import { about, admissions, builtPages, contact, features, footer, links, nav, school, socialLabel, sectionHref, ui, values, valuesIntro } from '../content'
import { useLang } from '../lang'
import { Photo } from './Photo'
import { Arcade, Icon, LineIcon, Rosette, Skyline } from './Art'

export function About() {
  const { t } = useLang()
  return (
    <section id="about" className="about">
      <div className="wrap about-grid">
        <div>
          <LineIcon name="vision" />
          <div>
            <h2>{t(about.visionTitle)}</h2>
            <p>{t(about.vision)}</p>
          </div>
        </div>
        <div>
          <LineIcon name="mission" />
          <div>
            <h2>{t(about.missionTitle)}</h2>
            <p>{t(about.mission)}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Values() {
  const { t } = useLang()
  return (
    <section id="values" className="values">
      <Rosette className="start" />
      <Rosette className="end" />
      <div className="wrap">
        <h2 className="ornate">{t(valuesIntro.title)}</h2>
        <ul className="values-grid">
          {values.map((value) => (
            <li key={value.icon}>
              <LineIcon name={value.icon} />
              <h3>{t(value.title)}</h3>
              <p>{t(value.body)}</p>
            </li>
          ))}
        </ul>
        <ul className="features">
          {features.map((feature) => (
            <li key={feature.image}>
              <a href={feature.href}>
                <span className="feature-photo"><Photo src={feature.image} alt="" loading="lazy" sizes="(max-width: 560px) 100vw, (max-width: 1240px) 33vw, 410px" style={{ objectPosition: feature.focus }} /></span>
                <span className="feature-title">{t(feature.title)} <Icon name="arrow" /></span>
              </a>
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
      <Arcade />
      <Skyline />
      <div className="wrap">
        <div className="admissions-copy">
          <h2>{t(admissions.title)}</h2>
          <p>{t(admissions.body)}</p>
          <div className="actions">
            <a className="btn btn-main" href={links.register}>{t(ui.applyNow)} <Icon name="arrow" /></a>
            <a className="btn btn-white" href={links.documents}>{t(admissions.documents)}</a>
          </div>
        </div>
      </div>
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
          <h2>{t(footer.explore)}</h2>
          <ul>
            {nav.filter((item) => item.id !== 'contact' || builtPages.has('contact')).map((item) => (
              <li key={item.id}><a href={sectionHref(item.id)}>{t(item.label)}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{t(footer.parents)}</h2>
          <ul>
            <li><a href={links.portal}>{t(ui.portal)}</a></li>
            <li><a href={links.register}>{t(ui.applyNow)}</a></li>
            <li><a href={links.documents}>{t(admissions.documents)}</a></li>
          </ul>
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
          <h2>{t(footer.follow)}</h2>
          <div className="socials">
            {socials.map((name) => (
              <a key={name} href={links[name]} aria-label={socialLabel[name]}><Icon name={name} /></a>
            ))}
          </div>
        </div>
      </div>
      <p className="wrap rights">© {new Date().getFullYear()} {t(school)}. {t(footer.rights)}</p>
      <div className="lattice-band" aria-hidden="true" />
    </footer>
  )
}
