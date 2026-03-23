import React from 'react'
import CampusScene from './CampusScene'

const campuses = [
  {
    city: 'Fukuoka',
    name: 'Dazaifu Campus (Main)',
    desc: 'The main campus offering all departments across Faculty of Economics and Faculty of Management. Located in the historic city of Dazaifu.',
    image: '/images/jue_campus_main.png',
  },
  {
    city: 'Tokyo',
    name: 'Shibuya Campus',
    desc: 'Located in the heart of Shibuya. Home to the Graduate School and Faculty of Management, attracting students from 40+ countries.',
    image: '/images/jue_tokyo_campus.png',
  },
  {
    city: 'Kobe',
    name: 'Sannomiya Campus',
    desc: 'Specializing in the Department of Commerce, set in the international port city of Kobe with stunning mountain views.',
    image: '/images/jue_kobe_campus.png',
  },
]

export default function CampusSection() {
  return (
    <section className="campus-3d" id="campuses">
      <div className="section__header">
        <span className="section__label">Three Campuses, One Vision</span>
        <h2 className="section__title" style={{ color: '#fff' }}>Explore Our Campuses</h2>
        <p className="section__subtitle" style={{ color: 'rgba(255,255,255,0.5)' }}>
          JUE operates across three unique locations in Japan, each with its own character and academic focus.
        </p>
      </div>

      <div className="campus-3d__canvas">
        <CampusScene />
      </div>

      <div className="campus-cards">
        {campuses.map((campus, i) => (
          <div className="campus-card" key={i} id={`campus-card-${i}`}>
            <div className="campus-card__city">{campus.city}</div>
            <div className="campus-card__name">{campus.name}</div>
            <div className="campus-card__desc">{campus.desc}</div>
            <div className="campus-card__image">
              <img src={campus.image} alt={campus.name} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
