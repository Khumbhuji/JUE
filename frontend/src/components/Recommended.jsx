import React from 'react'
import { Link } from 'react-router-dom'

const recommendedItems = [
  { title: "President's Message", subtitle: '学長メッセージ', image: '/images/jue_campus_main.png', path: '/about/president' },
  { title: 'Philosophy', subtitle: '建学の精神', image: '/images/jue_graduation.png', path: '/about/philosophy' },
  { title: 'Global Engagement', subtitle: 'グローバル', image: '/images/jue_global_students.png', path: '/about/global' },
  { title: 'Campuses', subtitle: 'キャンパス', image: '/images/jue_kobe_campus.png', path: '/about/campuses' },
  { title: 'Admissions', subtitle: '入試案内', image: '/images/jue_tokyo_campus.png', path: '/admissions' },
  { title: 'Scholarships', subtitle: '奨学金', image: '/images/jue_economics_class.png', path: '/admissions/tuition' },
  { title: 'Study Abroad', subtitle: '留学・国際', image: '/images/jue_global_students.png', path: '/academics/study-abroad' },
  { title: 'Career Support', subtitle: 'キャリア支援', image: '/images/jue_campus_main.png', path: '/student-life/careers' },
]

export default function Recommended() {
  return (
    <section className="section section--gray" id="recommended">
      <div className="section__header">
        <span className="section__label">Recommended</span>
        <h2 className="section__title">Explore JUE</h2>
        <p className="section__subtitle">
          Quick access to the most sought-after information about Japan University of Economics.
        </p>
      </div>

      <div className="recommended-grid">
        {recommendedItems.map((item, i) => (
          <Link to={item.path} className="recommended-card" key={i} id={`recommended-card-${i}`}>
            <div className="recommended-card__image">
              <img src={item.image} alt={item.title} />
            </div>
            <div className="recommended-card__title">{item.title}</div>
            <div className="recommended-card__subtitle">{item.subtitle}</div>
          </Link>
        ))}
      </div>
    </section>
  )
}
