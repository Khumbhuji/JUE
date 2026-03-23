import React, { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'

const slides = [
  { image: '/images/jue_campus_main.png', alt: 'JUE Fukuoka Campus' },
  { image: '/images/jue_tokyo_campus.png', alt: 'JUE Tokyo Shibuya Campus' },
  { image: '/images/jue_global_students.png', alt: 'Global Students at JUE' },
  { image: '/images/jue_kobe_campus.png', alt: 'JUE Kobe Sannomiya Campus' },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(nextSlide, 7000)
    return () => clearInterval(timer)
  }, [nextSlide])

  return (
    <section className="hero" id="hero">
      <div className="hero__slides">
        {slides.map((slide, i) => (
          <div className={`hero__slide ${i === current ? 'active' : ''}`} key={i}>
            <img src={slide.image} alt={slide.alt} />
          </div>
        ))}
      </div>

      <div className="hero__overlay" />

      <div className="hero__content">
        <div className="hero__badge">✦ Est. 1968 · Fukuoka · Tokyo · Kobe</div>
        <h1 className="hero__title">
          <span className="hero__title-jp">日本経済大学</span>
          Japan University<br />of Economics
        </h1>
        <p className="hero__subtitle">Training for Life through Individuality</p>
        <div className="hero__cta-group">
          <Link to="/admissions" className="hero__cta hero__cta--primary" id="hero-cta-admissions">
            Apply Now
          </Link>
          <Link to="/academics" className="hero__cta hero__cta--secondary" id="hero-cta-programs">
            Explore Programs
          </Link>
          <Link to="/about" className="hero__cta hero__cta--secondary" id="hero-cta-about">
            Discover JUE
          </Link>
        </div>
      </div>

      <div className="hero__indicators">
        {slides.map((_, i) => (
          <button
            className={`hero__indicator ${i === current ? 'active' : ''}`}
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="hero__scroll-indicator">
        <span className="hero__scroll-text">Scroll</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  )
}
