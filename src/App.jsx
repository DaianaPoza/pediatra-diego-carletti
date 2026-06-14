import './App.css'
import Hero from './components/Hero'

const icons = {
  calendar: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3v3M17 3v3M4.5 9h15M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
      <path d="m9 15 2 2 4-5" />
    </svg>
  ),
  home: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m3 11 9-8 9 8" />
      <path d="M5.5 9.5V21h13V9.5M9 21v-7h6v7" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".75" className="fill" />
    </svg>
  ),
  arrowUpRight: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  ),
  location: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.6Z" />
      <path d="M8.2 7.8c.2-.5.4-.5.8-.5h.4c.2 0 .4 0 .5.4l.8 2c.1.3.1.5-.1.7l-.6.8c-.2.2-.1.4 0 .6.8 1.4 1.9 2.5 3.4 3.1.3.1.5.1.6-.1l.9-1.1c.2-.2.4-.3.7-.2l1.9.9c.3.1.4.3.4.5 0 .3-.2 1.5-.9 2.1-.6.6-1.5.8-2.4.6-1-.2-2.4-.7-4.1-2.2-2-1.7-3.3-3.9-3.7-5.2-.4-1.3.1-2 .4-2.4Z" />
    </svg>
  ),
}

const contacts = [
  {
    icon: 'location',
    eyebrow: 'Consulta presencial',
    title: 'Consultorios Terrazas',
    detail: 'Fuerte Argentino 887, departamento C',
    href: 'https://www.google.com/maps/search/?api=1&query=Fuerte+Argentino+887+Bahia+Blanca',
    label: 'Ver ubicación',
  },
  {
    icon: 'home',
    eyebrow: 'Atención flexible',
    title: 'Virtual y a domicilio',
    detail: 'Coordinación directa por WhatsApp',
    href: 'https://wa.me/5492915228270',
    label: 'Coordinar consulta',
  },
  {
    icon: 'instagram',
    eyebrow: 'Contenido y novedades',
    title: '@pediatra.diegocarletti',
    detail: 'Consejos para acompañar cada etapa',
    href: 'https://www.instagram.com/pediatra.diegocarletti/',
    label: 'Seguir en Instagram',
  },
]

function ContactItem({ icon, eyebrow, title, detail, href, label }) {
  return (
    <a className="contact-item" href={href} target="_blank" rel="noreferrer" aria-label={label}>
      <span className="contact-icon">{icons[icon]}</span>
      <span className="contact-copy">
        <span className="contact-eyebrow">{eyebrow}</span>
        <strong>{title}</strong>
        <span>{detail}</span>
      </span>
      <span className="contact-arrow" aria-hidden="true">
        <span>Ver</span>
        {icons.arrowUpRight}
      </span>
    </a>
  )
}

function App() {
  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <article className="digital-card">
        <Hero />

        <section className="info-panel">
          <header className="info-header">
            <div>
              <p className="overline">Contacto directo</p>
              <h2>¿Cómo puedo<br /><em>ayudarte?</em></h2>
            </div>
            <p className="intro-text">
              Elegí el tipo de atención que necesitás y coordinemos una consulta.
            </p>
          </header>

          <div className="primary-actions">
            <a className="button button-primary" href="https://wa.me/5492914264559" target="_blank" rel="noreferrer">
              {icons.whatsapp}
              <span><small>Turnos por WhatsApp</small>291 426-4559</span>
            </a>
            <a className="button button-secondary" href="https://www.bahiaturnos.com.ar" target="_blank" rel="noreferrer">
              {icons.calendar}
              <span><small>Reserva online</small>Bahía Turnos</span>
            </a>
          </div>

          <div className="contact-list">
            {contacts.map((contact) => <ContactItem key={contact.title} {...contact} />)}
          </div>

          <footer className="card-footer">
            <a href="mailto:meddiegocarletti@gmail.com">
              {icons.mail}
              meddiegocarletti@gmail.com
            </a>
            <span>Bahía Blanca, Argentina</span>
          </footer>
        </section>
      </article>
    </main>
  )
}

export default App
