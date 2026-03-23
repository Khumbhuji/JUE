import React from 'react'
import { Link } from 'react-router-dom'

export default function AnnouncementBanner() {
  return (
    <Link to="/admissions" className="announcement-banner" id="announcement-banner">
      <span className="announcement-banner__icon">🎓</span>
      <span>Spring 2026 Admissions Now Open — Apply for Fukuoka, Tokyo & Kobe Campuses</span>
      <span className="announcement-banner__arrow">→</span>
    </Link>
  )
}
