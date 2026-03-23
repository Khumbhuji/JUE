import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const quickLinks = [
  { label: 'Admissions', path: '/admissions' },
  { label: 'Faculty of Economics', path: '/academics/economics' },
  { label: 'Faculty of Management', path: '/academics/management' },
  { label: 'Scholarships', path: '/admissions/tuition' },
  { label: 'Campus Life', path: '/student-life' },
  { label: 'International Students', path: '/admissions/international' },
  { label: 'Graduate School', path: '/admissions/graduate' },
  { label: 'Study Abroad', path: '/academics/study-abroad' },
  { label: 'Career Support', path: '/student-life/careers' },
  { label: 'Open Campus', path: '/admissions/events' },
]

export default function SearchOverlay({ isOpen, onClose }) {
  const inputRef = useRef()
  const navigate = useNavigate()

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current.focus(), 300)
    }
  }, [isOpen])

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [onClose])

  const handleQuickLink = (path) => {
    onClose()
    navigate(path)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onClose()
    navigate('/news')
  }

  return (
    <div className={`search-overlay ${isOpen ? 'open' : ''}`} id="search-overlay">
      <button className="search-overlay__close" onClick={onClose} id="search-close-btn">✕</button>
      <div className="search-overlay__inner">
        <div className="search-overlay__title">Search JUE · 検索</div>
        <form onSubmit={handleSubmit}>
          <div className="search-overlay__input-wrap">
            <input
              ref={inputRef}
              className="search-overlay__input"
              type="text"
              placeholder="Search programs, news, events..."
              id="search-input"
            />
          </div>
        </form>
        <div className="search-overlay__quick">
          <div className="search-overlay__quick-title">Popular Searches · よく検索されるキーワード</div>
          <div className="search-overlay__quick-links">
            {quickLinks.map((link, i) => (
              <button
                className="search-overlay__quick-link"
                key={i}
                onClick={() => handleQuickLink(link.path)}
                id={`quick-link-${i}`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
