import { useState } from 'react'
import './Work.scss'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { workSections } from '../../data/work'
import VideoPopup from '../VideoPopup/VideoPopup'

const categories = ['All', ...workSections.map((s) => s.title)]

function playVideo(e) {
  const v = e.currentTarget.querySelector('video')
  if (v) { v.currentTime = 0; v.play().catch(() => {}) }
}
function pauseVideo(e) {
  const v = e.currentTarget.querySelector('video')
  if (v) v.pause()
}

export default function Work() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState('All')
  const [popup, setPopup] = useState(null)
  const visible = filter === 'All' ? workSections : workSections.filter((s) => s.title === filter)
  const visibleItems = visible.flatMap((s) => s.items)

  return (
    <div className="work-page">
      <section className="page-hero">
        <p className="page-hero__label">Our Portfolio</p>
        <h1 className="page-hero__title">Case Studies</h1>
        <p className="page-hero__sub">
          A curated selection of our most recent and impactful creative collaborations.
        </p>
      </section>

      <div className="container">
        <div className="filter-tabs" role="tablist">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              className={`filter-tabs__tab ${filter === c ? 'filter-tabs__tab--active' : ''}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {visible.map((section) => (
          <section className="work-group" key={section.title}>
            <div className="work-group__head">
              <span className="work-group__num">
                {String(workSections.indexOf(section) + 1).padStart(2, '0')}
              </span>
              <h2 className="work-group__title">{section.title}</h2>
            </div>
            <div className="work-grid">
              {section.items.map((p, i) => {
                const style = { objectFit: p.fit, padding: p.pad }
                return (
                  <motion.div
                    key={p.id}
                    className="work-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (i % 3) * 0.1, duration: 0.6 }}
                    onMouseEnter={playVideo}
                    onMouseLeave={pauseVideo}
                    onClick={() => setPopup(p)}
                  >
                    <div className="work-card__img" style={{ background: p.bg }}>
                      {p.videoSrc ? (
                        <video
                          src={p.poster ? `${p.videoSrc}#t=${p.poster}` : p.videoSrc}
                          style={style}
                          muted
                          loop
                          playsInline
                          preload="metadata"
                        />
                      ) : (
                        <img src={p.image} alt={p.title} style={style} loading="lazy" />
                      )}
                      <span className="work-card__overlay">{p.videoSrc ? 'Watch ▶' : 'View ↗'}</span>
                    </div>
                    <div className="work-card__content">
                      <h3 className="work-card__title">{p.title}</h3>
                      <p className="work-card__desc">{p.desc}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </section>
        ))}
      </div>

      <section className="work-footer">
        <h2>Want to see more?</h2>
        <p>We've worked with over 50+ brands globally. Let's talk about yours.</p>
        <button className="btn btn--gold btn--lg" onClick={() => navigate('/contact')}>Get in Touch</button>
      </section>

      {popup && (
        <VideoPopup item={popup} items={visibleItems} onClose={() => setPopup(null)} />
      )}
    </div>
  )
}
