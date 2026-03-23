import React, { useState, useEffect } from 'react'

export default function Featured() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/featured')
      .then((res) => res.json())
      .then((data) => { setItems(data); setLoading(false) })
      .catch(() => {
        setItems([
          { id: 1, title: 'JUE Partners with Global Tech Leaders for AI Business Program', category: 'Partnership', date: 'March 20, 2026', image: '/images/jue_tokyo_campus.png' },
          { id: 2, title: 'International Student Enrollment Reaches Record High at Tokyo Campus', category: 'Global', date: 'March 15, 2026', image: '/images/jue_global_students.png' },
          { id: 3, title: 'New Digital Business Management Department Launches', category: 'Academics', date: 'March 10, 2026', image: '/images/jue_economics_class.png' },
          { id: 4, title: 'Esports & Anime Industry Course Draws Worldwide Attention', category: 'Innovation', date: 'March 5, 2026', image: '/images/jue_campus_main.png' },
          { id: 5, title: 'Kobe Campus Commerce Students Win National Business Competition', category: 'Achievement', date: 'Feb 28, 2026', image: '/images/jue_kobe_campus.png' },
        ])
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <section className="section" id="featured">
        <div className="loading-spinner">
          <div className="loading-spinner__dot"></div>
          <div className="loading-spinner__dot"></div>
          <div className="loading-spinner__dot"></div>
        </div>
      </section>
    )
  }

  return (
    <section className="section" id="featured">
      <div className="section__header">
        <span className="section__label">Featured</span>
        <h2 className="section__title">Latest Highlights</h2>
        <p className="section__subtitle">
          Discover what's happening across JUE's three campuses in Fukuoka, Tokyo, and Kobe.
        </p>
      </div>

      <div className="featured-grid">
        {items.slice(0, 5).map((item, i) => (
          <div className="featured-grid__item" key={item.id || i} id={`featured-item-${i}`}>
            <img src={item.image} alt={item.title} />
            <div className="featured-grid__overlay" />
            <div className="featured-grid__content">
              <span className="featured-grid__category">{item.category}</span>
              <h3 className="featured-grid__title">{item.title}</h3>
              <span className="featured-grid__date">{item.date}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
