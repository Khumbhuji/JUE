import React, { useState, useEffect } from 'react'

export default function NewsEvents() {
  const [news, setNews] = useState([])
  const [events, setEvents] = useState([])

  useEffect(() => {
    fetch('/api/news').then(r => r.json()).then(setNews).catch(() => {
      setNews([
        { id: 1, date: '2026.03.22', tag: 'Global', title: 'JUE Tokyo campus welcomes largest international cohort from 40+ countries' },
        { id: 2, date: '2026.03.18', tag: 'Research', title: 'Faculty of Economics publishes groundbreaking study on Asian digital economies' },
        { id: 3, date: '2026.03.14', tag: 'Innovation', title: 'Esports & Anime Industry Course students launch award-winning mobile game' },
        { id: 4, date: '2026.03.10', tag: 'Partnership', title: 'JUE signs exchange agreement with 5 new European business schools' },
        { id: 5, date: '2026.03.06', tag: 'Achievement', title: 'Management students win Japan National Entrepreneurship Challenge' },
        { id: 6, date: '2026.03.02', tag: 'Campus', title: 'Fukuoka Dazaifu campus library renovation unveils new digital learning center' },
      ])
    })

    fetch('/api/events').then(r => r.json()).then(setEvents).catch(() => {
      setEvents([
        { id: 1, date: '2026.04.05', tag: 'Ceremony', title: 'Spring Entrance Ceremony 2026 — All Campuses' },
        { id: 2, date: '2026.04.12', tag: 'Open Campus', title: 'Tokyo Shibuya Campus Open Day for Prospective Students' },
        { id: 3, date: '2026.04.20', tag: 'Symposium', title: 'International Symposium on Digital Business Innovation' },
        { id: 4, date: '2026.05.01', tag: 'Career', title: 'JUE Job Fair — 200+ Companies Recruiting' },
        { id: 5, date: '2026.05.15', tag: 'Cultural', title: 'Dazaifu Campus Festival — Cultural Exchange Week' },
      ])
    })
  }, [])

  return (
    <section className="section section--gray" id="news">
      <div className="section__header">
        <span className="section__label">News & Events</span>
        <h2 className="section__title">Stay Informed</h2>
      </div>

      <div className="news-events">
        <div>
          <div className="news-events__title">
            News
            <a href="#" className="news-events__view-all">View All →</a>
          </div>
          <div className="news-events__list">
            {news.map((item) => (
              <a href="#" className="news-events__item" key={item.id} id={`news-item-${item.id}`}>
                <span className="news-events__item-date">{item.date}</span>
                <div className="news-events__item-content">
                  <span className="news-events__item-tag">{item.tag}</span>
                  <div className="news-events__item-title">{item.title}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="news-events__title">
            Events
            <a href="#" className="news-events__view-all">View All →</a>
          </div>
          <div className="news-events__list">
            {events.map((item) => (
              <a href="#" className="news-events__item" key={item.id} id={`event-item-${item.id}`}>
                <span className="news-events__item-date">{item.date}</span>
                <div className="news-events__item-content">
                  <span className="news-events__item-tag">{item.tag}</span>
                  <div className="news-events__item-title">{item.title}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
