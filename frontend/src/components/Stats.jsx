import React from 'react'

const stats = [
  { number: '2', label: 'Faculties' },
  { number: '7', label: 'Departments' },
  { number: '3', label: 'Campuses' },
  { number: '55+', label: 'Years of History' },
]

export default function Stats() {
  return (
    <section className="section section--gradient" id="stats">
      <div className="section__header">
        <span className="section__label">By the Numbers</span>
        <h2 className="section__title">JUE at a Glance</h2>
      </div>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div className="stat-card" key={i} id={`stat-card-${i}`}>
            <div className="stat-card__number">{stat.number}</div>
            <div className="stat-card__label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
