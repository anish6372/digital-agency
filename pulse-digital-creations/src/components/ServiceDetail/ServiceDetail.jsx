import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { services } from '../../data/services'
import ServiceMedia from '../ServiceMedia/ServiceMedia'
import '../ServicePage/Service.scss'
import './ServiceDetail.scss'

export default function ServiceDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const service = services.find((s) => s.slug === slug)
  if (!service) return <Navigate to="/services" replace />
  const others = services.filter((s) => s.slug !== slug)

  return (
    <div className="services-page service-detail">
      <section className="page-hero">
        <p className="page-hero__label"><Link to="/services">Services</Link> / {service.title}</p>
        <h1 className="page-hero__title">{service.heading}</h1>
        <p className="page-hero__sub">{service.tagline}</p>
      </section>

      <section className="service-detail__body">
        <div className="service-detail__text">
          {service.intro.map((p) => <p key={p}>{p}</p>)}
          <h2>What's included</h2>
          <ul className="srv-row__tags">
            {service.items.map((it) => <li key={it}>{it}</li>)}
          </ul>
        </div>
        {service.media.length > 0 && (
          <div className="service-detail__media">
            <ServiceMedia media={service.media} />
          </div>
        )}
      </section>

      <section className="service-detail__process">
        <h2>How we work</h2>
        <ol>
          {service.process.map((step, i) => (
            <li key={step.title}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="service-detail__more">
        <h2>Other services</h2>
        <ul>
          {others.map((s) => (
            <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>
          ))}
        </ul>
      </section>

      <section className="services-page__cta">
        <h2>Ready to Start?</h2>
        <p>Tell us about your project and we'll get back to you within a day.</p>
        <button className="btn btn--gold btn--lg" onClick={() => navigate('/contact')}>
          Start a Project
        </button>
      </section>
    </div>
  )
}
