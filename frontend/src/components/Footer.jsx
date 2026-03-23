import React from 'react'
import { Link } from 'react-router-dom'

const socialLinks = [
  { label: 'Facebook', icon: 'FB', url: 'https://www.facebook.com/nihonkeizaidaigaku/' },
  { label: 'Instagram', icon: 'IG', url: 'https://www.instagram.com/nihonkeizai_univ/' },
  { label: 'YouTube', icon: 'YT', url: 'https://www.youtube.com/@nihonkeizaidaigaku' },
  { label: 'Official Website', icon: '🌐', url: 'https://www.jue.ac.jp/' },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="footer" id="footer">
      <div className="footer__grid">
        <div>
          <div className="footer__brand-name">Japan University of Economics</div>
          <div className="footer__brand-jp">日本経済大学 · 都築学園グループ</div>
          <p className="footer__brand-desc">
            Founded in 1968, JUE is dedicated to "training for life through the development of individuality"
            (個性の伸展による人生練磨). Part of the Tsuzuki Education Group, we foster independent thinkers and
            global business leaders across our three campuses.
          </p>
          <address className="footer__brand-address">
            3-11-25 Gojo, Dazaifu, Fukuoka 818-0197 (Main Campus)<br />
            1-2-1 Jinnan, Shibuya-ku, Tokyo 150-0041<br />
            Sannomiya, Chuo-ku, Kobe, Hyogo<br />
            Tel: 092-921-9811 · Email: admit@fk.jue.ac.jp<br />
            <a href="https://www.jue.ac.jp" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.5)' }}>www.jue.ac.jp</a>
          </address>
          {/* Social links */}
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
            {socialLinks.map((s, i) => (
              <a
                href={s.url}
                key={i}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="sidebar__social-link"
                title={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="footer__col-title">About JUE · 大学について</div>
          <Link to="/about/president" className="footer__col-link">President's Message</Link>
          <Link to="/about/philosophy" className="footer__col-link">Philosophy & History</Link>
          <Link to="/about/campuses" className="footer__col-link">Campuses</Link>
          <Link to="/about/global" className="footer__col-link">Global Engagement</Link>
          <Link to="/about/alumni" className="footer__col-link">Alumni Network</Link>
          <a href="https://www.jue.ac.jp/aboutus/" target="_blank" rel="noopener noreferrer" className="footer__col-link">公式サイト →</a>
        </div>

        <div>
          <div className="footer__col-title">Academics · 教育</div>
          <Link to="/academics/economics" className="footer__col-link">Faculty of Economics</Link>
          <Link to="/academics/management" className="footer__col-link">Faculty of Management</Link>
          <Link to="/academics/graduate" className="footer__col-link">Graduate School</Link>
          <Link to="/academics/study-abroad" className="footer__col-link">Study Abroad</Link>
          <Link to="/admissions" className="footer__col-link">Admissions Guide</Link>
          <Link to="/admissions/tuition" className="footer__col-link">Scholarships</Link>
          <a href="https://www.jue.ac.jp/department_top/" target="_blank" rel="noopener noreferrer" className="footer__col-link">学部・学科 →</a>
        </div>

        <div>
          <div className="footer__col-title">Campus Life · 学生生活</div>
          <Link to="/student-life/clubs" className="footer__col-link">Clubs & Activities</Link>
          <Link to="/student-life/careers" className="footer__col-link">Career Support</Link>
          <Link to="/student-life/dorms" className="footer__col-link">Dormitories & Facilities</Link>
          <Link to="/research" className="footer__col-link">Research</Link>
          <Link to="/news" className="footer__col-link">News & Events</Link>
          <a href="https://www.jue.ac.jp/for_applicant/opencampus_top/" target="_blank" rel="noopener noreferrer" className="footer__col-link">オープンキャンパス →</a>
          <a href="https://www.jue.ac.jp/contact/" target="_blank" rel="noopener noreferrer" className="footer__col-link">資料請求 →</a>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="footer__copyright">
          © 2026 Japan University of Economics (日本経済大学). 都築学園グループ All rights reserved.
          <br />
          <a href="https://www.jue.ac.jp/privacy/" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.3)' }}>Privacy Policy</a>
          {' · '}
          <a href="https://www.jue.ac.jp/sitemap/" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.3)' }}>Sitemap</a>
          {' · '}
          <a href="https://www.jue.ac.jp/group/" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.3)' }}>Group Links</a>
        </div>
        <button className="footer__back-to-top" onClick={scrollToTop} id="back-to-top-btn">
          ↑ Page Top · ページTOP
        </button>
      </div>
    </footer>
  )
}
