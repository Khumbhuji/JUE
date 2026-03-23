import React, { useState, useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Sidebar from './components/Sidebar'
import SearchOverlay from './components/SearchOverlay'
import ThreeBackground from './components/ThreeBackground'
import Hero from './components/Hero'
import SectionNav from './components/SectionNav'
import AnnouncementBanner from './components/AnnouncementBanner'
import Featured from './components/Featured'
import NewsEvents from './components/NewsEvents'
import KeioTimes from './components/KeioTimes'
import CampusSection from './components/CampusSection'
import Stats from './components/Stats'
import Recommended from './components/Recommended'
import Footer from './components/Footer'
import GenericPage from './pages/GenericPage'

gsap.registerPlugin(ScrollTrigger)

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function useScrollAnimations() {
  useEffect(() => {
    // Animate all sections with gsap-reveal class
    const reveals = document.querySelectorAll('.gsap-reveal')
    reveals.forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      })
    })

    const leftReveals = document.querySelectorAll('.gsap-reveal-left')
    leftReveals.forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      })
    })

    const rightReveals = document.querySelectorAll('.gsap-reveal-right')
    rightReveals.forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      })
    })

    const scaleReveals = document.querySelectorAll('.gsap-reveal-scale')
    scaleReveals.forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      })
    })

    // Stagger children in grids
    const grids = document.querySelectorAll('.featured-grid, .times-grid, .campus-cards, .recommended-grid, .stats-grid')
    grids.forEach((grid) => {
      gsap.from(grid.children, {
        opacity: 0,
        y: 40,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: grid,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])
}

function HomePage() {
  useScrollAnimations()

  return (
    <>
      <Hero />
      <AnnouncementBanner />
      <SectionNav />
      <div className="gsap-reveal"><Featured /></div>
      <div className="gsap-reveal"><NewsEvents /></div>
      <div className="gsap-reveal"><KeioTimes /></div>
      <CampusSection />
      <div className="gsap-reveal"><Stats /></div>
      <div className="gsap-reveal"><Recommended /></div>
    </>
  )
}

function FloatingApply() {
  const [visible, setVisible] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (location.pathname !== '/') return null

  return visible ? (
    <Link to="/admissions" className="floating-apply" id="floating-apply-btn">
      <span className="floating-apply__icon">🎓</span>
      Apply Now · 出願する
    </Link>
  ) : null
}

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <>
      <ScrollToTop />
      <ThreeBackground />
      <FloatingApply />

      <button
        className={`mobile-nav-toggle ${sidebarOpen ? 'active' : ''}`}
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle navigation"
        id="mobile-nav-toggle"
      >
        <span></span>
      </button>

      <div className="app-layout">
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/*" element={<GenericPage />} />
          </Routes>
          <Footer />
        </main>

        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onSearchOpen={() => { setSearchOpen(true); setSidebarOpen(false) }}
        />
      </div>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
