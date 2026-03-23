import React, { useState, useEffect } from 'react'

export default function KeioTimes() {
  const [articles, setArticles] = useState([])

  useEffect(() => {
    fetch('/api/keio-times').then(r => r.json()).then(setArticles).catch(() => {
      setArticles([
        { id: 1, title: 'From Fukuoka to the World — JUE Graduates Making an Impact', tag: 'Feature Story', excerpt: 'Following the journeys of JUE alumni who are shaping global business from Tokyo to Silicon Valley.', image: '/images/jue_graduation.png' },
        { id: 2, title: 'The Tsuzuki Vision: Individuality as the Foundation', tag: 'Philosophy', excerpt: 'How JUE\'s founding principle of "training for life through individuality" shapes modern education.', image: '/images/jue_campus_main.png' },
        { id: 3, title: 'Digital Business: Japan\'s New Frontier', tag: 'Innovation', excerpt: 'Inside JUE\'s cutting-edge Digital Business Management department and its industry partnerships.', image: '/images/jue_tokyo_campus.png' },
        { id: 4, title: 'Kobe Commerce: Where East Meets West', tag: 'Campus Life', excerpt: 'The unique international atmosphere of JUE\'s Kobe campus and its role in global trade education.', image: '/images/jue_kobe_campus.png' },
      ])
    })
  }, [])

  return (
    <section className="section" id="jue-times">
      <div className="section__header">
        <span className="section__label">JUE Times</span>
        <h2 className="section__title">Stories & Perspectives</h2>
        <p className="section__subtitle">
          In-depth features exploring the people, ideas, and spirit of Japan University of Economics.
        </p>
      </div>

      <div className="times-grid">
        {articles.map((article) => (
          <div className="times-card" key={article.id} id={`times-card-${article.id}`}>
            <div className="times-card__image">
              <img src={article.image} alt={article.title} />
            </div>
            <div className="times-card__body">
              <span className="times-card__tag">{article.tag}</span>
              <h3 className="times-card__title">{article.title}</h3>
              <p className="times-card__excerpt">{article.excerpt}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
