import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const navItems = [
  {
    label: 'About JUE',
    labelJp: '大学について',
    path: '/about',
    children: [
      { label: "President's Message", path: '/about/president' },
      { label: 'Philosophy & History', path: '/about/philosophy' },
      { label: 'Campuses', path: '/about/campuses' },
      { label: 'Global Engagement', path: '/about/global' },
      { label: 'Alumni Network', path: '/about/alumni' },
      { label: 'SDGs Initiatives', path: '/about/sdgs' },
    ],
  },
  {
    label: 'Admissions',
    labelJp: '入試案内',
    path: '/admissions',
    children: [
      { label: 'Undergraduate', path: '/admissions/undergraduate' },
      { label: 'Graduate School', path: '/admissions/graduate' },
      { label: 'International Students', path: '/admissions/international' },
      { label: 'Open Campus Events', path: '/admissions/events' },
      { label: 'Tuition & Scholarships', path: '/admissions/tuition' },
    ],
  },
  {
    label: 'Academics',
    labelJp: '教育',
    path: '/academics',
    children: [
      { label: 'Faculty of Economics', path: '/academics/economics' },
      { label: 'Faculty of Management', path: '/academics/management' },
      { label: 'Graduate School', path: '/academics/graduate' },
      { label: 'DX Program', path: '/academics/dx-program' },
      { label: 'Study Abroad', path: '/academics/study-abroad' },
      { label: 'Academic Calendar', path: '/academics/calendar' },
    ],
  },
  {
    label: 'Research',
    labelJp: '研究',
    path: '/research',
    children: [
      { label: 'Research Centers', path: '/research/centers' },
      { label: 'Faculty Research', path: '/research/faculty' },
      { label: 'Industry Collaboration', path: '/research/industry' },
    ],
  },
  {
    label: 'Student Life',
    labelJp: 'キャンパスライフ',
    path: '/student-life',
    children: [
      { label: 'Clubs & Activities', path: '/student-life/clubs' },
      { label: 'Career Support', path: '/student-life/careers' },
      { label: 'Dormitories & Facilities', path: '/student-life/dorms' },
      { label: 'Health & Wellness', path: '/student-life/health' },
    ],
  },
  {
    label: 'News & Events',
    labelJp: 'お知らせ',
    path: '/news',
  },
]

const audienceLinks = [
  { label: '受験生の方へ (Prospective)', path: '/admissions', icon: '🎓' },
  { label: '留学生の方へ (International)', path: '/admissions/international', icon: '🌏' },
  { label: '在学生の方へ (Current)', path: '/student-life', icon: '📚' },
  { label: '卒業生の方へ (Alumni)', path: '/about/alumni', icon: '🎖️' },
  { label: '企業の方へ (Companies)', path: '/research/industry', icon: '🏢' },
]

const socialLinks = [
  { label: 'Facebook', icon: 'FB', url: 'https://www.facebook.com/nihonkeizaidaigaku/' },
  { label: 'Instagram', icon: 'IG', url: 'https://www.instagram.com/nihonkeizai_univ/' },
  { label: 'YouTube', icon: 'YT', url: 'https://www.youtube.com/@nihonkeizaidaigaku' },
  { label: 'Website', icon: 'WEB', url: 'https://www.jue.ac.jp/' },
]

export default function Sidebar({ isOpen, onClose, onSearchOpen }) {
  const [openMenu, setOpenMenu] = useState(null)
  const [lang, setLang] = useState('EN')
  const location = useLocation()
  const navigate = useNavigate()

  const toggleMenu = (idx) => {
    setOpenMenu(openMenu === idx ? null : idx)
  }

  const handleAccess = () => {
    onClose()
    navigate('/about/campuses')
  }

  const toggleLang = () => {
    setLang(lang === 'EN' ? 'JP' : 'EN')
  }

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`} id="sidebar">
      <div className="sidebar__logo">
        <Link to="/" onClick={onClose}>
          <div className="sidebar__logo-icon">JUE</div>
          <div className="sidebar__logo-text">Japan University</div>
          <div className="sidebar__logo-subtext">of Economics · 日本経済大学</div>
        </Link>
      </div>

      <div className="sidebar__top-actions">
        <button className="sidebar__action-btn" id="sidebar-search-btn" onClick={() => { onSearchOpen(); }}>
          🔍 Search
        </button>
        <button className="sidebar__action-btn" id="sidebar-access-btn" onClick={handleAccess}>
          📍 Access
        </button>
        <button className="sidebar__action-btn" id="sidebar-lang-btn" onClick={toggleLang}>
          {lang === 'EN' ? '🇬🇧 EN' : '🇯🇵 JP'}
        </button>
      </div>

      {/* Apply Now CTA */}
      <div className="sidebar__apply">
        <Link to="/admissions" className="sidebar__apply-btn" onClick={onClose} id="sidebar-apply-btn">
          ✦ Apply Now — 出願する
        </Link>
      </div>

      <nav className="sidebar__nav">
        <ul className="sidebar__nav-list">
          {navItems.map((item, i) => (
            <li className="sidebar__nav-item" key={i}>
              {item.children ? (
                <>
                  <div
                    className={`sidebar__nav-link ${location.pathname.startsWith(item.path) ? 'active' : ''}`}
                    onClick={() => toggleMenu(i)}
                    id={`nav-${item.path.replace(/\//g, '-')}`}
                  >
                    <span>{item.label}</span>
                    <span className="sidebar__nav-arrow" style={{
                      transform: openMenu === i ? 'rotate(90deg)' : 'none'
                    }}>▸</span>
                  </div>
                  <div className={`sidebar__subnav ${openMenu === i ? 'open' : ''}`}>
                    <Link to={item.path} className="sidebar__subnav-link" onClick={onClose}>
                      Overview · 概要
                    </Link>
                    {item.children.map((child, j) => (
                      <Link to={child.path} className="sidebar__subnav-link" key={j} onClick={onClose}>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link
                  to={item.path}
                  className={`sidebar__nav-link ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <span>{item.label}</span>
                  <span className="sidebar__nav-arrow">▸</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar__audience">
        <div className="sidebar__audience-title">For · 対象別</div>
        {audienceLinks.map((link, i) => (
          <Link to={link.path} className="sidebar__audience-link" key={i} onClick={onClose}>
            <span>{link.icon}</span> {link.label}
          </Link>
        ))}
      </div>

      <div className="sidebar__social">
        {socialLinks.map((s, i) => (
          <a className="sidebar__social-link" href={s.url} key={i} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
            {s.icon}
          </a>
        ))}
      </div>
    </aside>
  )
}
