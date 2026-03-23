import React from 'react'
import { Link, useParams } from 'react-router-dom'

const pageData = {
  about: {
    label: 'About JUE',
    title: 'Japan University of Economics',
    image: '/images/jue_campus_main.png',
    content: () => (
      <>
        <h2>Our University</h2>
        <p>
          Japan University of Economics (JUE / 日本経済大学) is a private university headquartered in Dazaifu, Fukuoka.
          Founded in 1968 as Daiichi University of Economics, we adopted our current name in 2010.
          JUE is part of the Tsuzuki Education Group, one of Japan's largest private education organizations.
        </p>
        <p>
          Our founding philosophy centers on <strong>"training for life through the development of individuality"</strong> —
          aiming to develop individuals, give them confidence, and send them out into the world as global leaders.
        </p>
        <h2>Three Campuses</h2>
        <ul>
          <li><strong>Dazaifu, Fukuoka</strong> — Main campus offering all departments</li>
          <li><strong>Shibuya, Tokyo</strong> — Faculty of Management & Graduate School</li>
          <li><strong>Sannomiya, Kobe</strong> — Department of Commerce</li>
        </ul>
        <h2>Global Community</h2>
        <p>
          JUE is known for its exceptionally diverse student body. Our Tokyo campus has over 80% international students
          from more than 40 countries, creating a truly global learning environment. We rank among Japan's top universities
          for international student enrollment.
        </p>
      </>
    ),
  },
  'about/president': {
    label: 'About JUE',
    title: "President's Message",
    image: '/images/jue_campus_main.png',
    content: () => (
      <>
        <h2>A Message from the President</h2>
        <p>
          Welcome to Japan University of Economics. Since our founding in 1968, we have dedicated ourselves to
          nurturing independent thinkers who can contribute meaningfully to society.
        </p>
        <p>
          In today's rapidly changing global landscape, the ability to think creatively and act with confidence
          has never been more important. Our mission of "training for life through the development of individuality"
          prepares students not just for careers, but for lives of purpose and impact.
        </p>
        <h2>Looking Forward</h2>
        <p>
          As we continue to expand our global partnerships and introduce innovative programs — from Digital Business
          Management to our pioneering Esports & Anime Industry courses — we remain committed to providing an
          education that is both deeply rooted in Japanese values and genuinely international in outlook.
        </p>
      </>
    ),
  },
  'about/philosophy': {
    label: 'About JUE',
    title: 'Philosophy & History',
    image: '/images/jue_graduation.png',
    content: () => (
      <>
        <h2>Founding Philosophy</h2>
        <p>
          <em>"Training for life through the development of individuality"</em> (個性の発見はすなわち人生の練磨) —
          This principle, established at our founding, continues to guide everything we do at JUE.
        </p>
        <h2>Our History</h2>
        <ul>
          <li><strong>1968</strong> — Founded as Daiichi University of Economics (第一経済大学) in Dazaifu, Fukuoka</li>
          <li><strong>2007</strong> — Renamed to Fukuoka University of Economics (福岡経済大学)</li>
          <li><strong>2010</strong> — Adopted current name: Japan University of Economics (日本経済大学)</li>
          <li><strong>2010s</strong> — Rapid expansion of international programs and student enrollment</li>
          <li><strong>2020s</strong> — Introduction of Digital Business Management and Creative Production departments</li>
        </ul>
        <h2>Tsuzuki Education Group</h2>
        <p>
          JUE is a proud member of the Tsuzuki Education Group, one of Japan's most prominent private education
          organizations, which encompasses universities, high schools, and vocational institutions across the country.
        </p>
      </>
    ),
  },
  'about/campuses': {
    label: 'About JUE',
    title: 'Our Campuses',
    image: '/images/jue_tokyo_campus.png',
    content: () => (
      <>
        <h2>Dazaifu, Fukuoka — Main Campus</h2>
        <p>
          Set in the historic city of Dazaifu, our main campus offers the complete JUE experience with all seven
          departments across both faculties. The campus features modern facilities surrounded by natural beauty
          and the cultural heritage of Dazaifu Tenmangu shrine.
        </p>
        <h2>Shibuya, Tokyo Campus</h2>
        <p>
          Located in the vibrant heart of Shibuya, our Tokyo campus is a hub for Management, Global Business,
          Creative Production, and Digital Business Management. It also houses the Graduate School of Business.
          With over 80% international students, it's one of the most diverse campuses in Japan.
        </p>
        <h2>Sannomiya, Kobe Campus</h2>
        <p>
          Our Kobe campus specializes in the Department of Commerce, leveraging Kobe's position as one of
          Japan's most important port cities and international trade hubs. Students benefit from close ties
          to the business community in the Kansai region.
        </p>
      </>
    ),
  },
  'about/global': {
    label: 'About JUE',
    title: 'Global Engagement',
    image: '/images/jue_global_students.png',
    content: () => (
      <>
        <h2>A Truly Global University</h2>
        <p>
          JUE welcomes students from over 40 countries, creating one of Japan's most internationally diverse
          campus communities. Our commitment to global education is reflected in our exchange programs,
          multilingual support, and internationally focused curricula.
        </p>
        <h2>International Partnerships</h2>
        <p>
          We maintain active exchange agreements with universities across Asia, Europe, North America, and Oceania,
          providing our students with opportunities for study abroad, joint research, and cross-cultural collaboration.
        </p>
        <h2>Global Business Focus</h2>
        <p>
          Our Department of Global Business and various international courses prepare students to navigate the
          complexities of the modern global economy. Programs include Airline Business, Hotel & Tourism, and
          international economics courses taught in multiple languages.
        </p>
      </>
    ),
  },
  'about/alumni': {
    label: 'About JUE',
    title: 'Alumni Network',
    image: '/images/jue_graduation.png',
    content: () => (
      <>
        <h2>JUE Alumni Community</h2>
        <p>
          Our graduates are active leaders in business, government, and organizations across Japan and the world.
          The JUE alumni network spans industries from finance and commerce to entertainment and technology.
        </p>
        <h2>Stay Connected</h2>
        <p>
          JUE maintains an active alumni association with regular reunions, networking events, and mentorship
          programs connecting current students with experienced professionals.
        </p>
      </>
    ),
  },
  admissions: {
    label: 'Admissions',
    title: 'Admissions Guide',
    image: '/images/jue_campus_main.png',
    content: () => (
      <>
        <h2>Undergraduate Admissions</h2>
        <p>
          JUE offers admissions across three campuses. Each campus provides unique programs tailored to specific
          academic and career goals in economics, business, and management.
        </p>
        <h2>Campus-Specific Programs</h2>
        <div className="dept-grid">
          <div className="dept-card">
            <div className="dept-card__faculty">Fukuoka Campus</div>
            <div className="dept-card__name">All Departments</div>
            <div className="dept-card__desc">Full access to all 7 departments across both faculties</div>
          </div>
          <div className="dept-card">
            <div className="dept-card__faculty">Tokyo Campus</div>
            <div className="dept-card__name">Faculty of Management</div>
            <div className="dept-card__desc">Management, Global Business, Creative Production, Digital Business</div>
          </div>
          <div className="dept-card">
            <div className="dept-card__faculty">Kobe Campus</div>
            <div className="dept-card__name">Dept. of Commerce</div>
            <div className="dept-card__desc">Accounting, Finance, Marketing, Hotel & Tourism</div>
          </div>
        </div>
        <h2>How to Apply</h2>
        <p>
          Applications are accepted through multiple admission tracks including general entrance examinations,
          recommendation-based admissions, and special international student admissions. Visit our admissions
          office or contact us for detailed application procedures.
        </p>
      </>
    ),
  },
  'admissions/undergraduate': {
    label: 'Admissions',
    title: 'Undergraduate Programs',
    image: '/images/jue_economics_class.png',
    content: () => (
      <>
        <h2>Faculty of Economics</h2>
        <div className="dept-grid">
          <div className="dept-card">
            <div className="dept-card__faculty">Faculty of Economics</div>
            <div className="dept-card__name">Department of Economics</div>
            <div className="dept-card__desc">Japanese Economics, Global Contribution, Public Official courses</div>
          </div>
          <div className="dept-card">
            <div className="dept-card__faculty">Faculty of Economics</div>
            <div className="dept-card__name">Department of Commerce</div>
            <div className="dept-card__desc">Accounting & Finance, Marketing, Hotel & Tourism, Airline Business</div>
          </div>
          <div className="dept-card">
            <div className="dept-card__faculty">Faculty of Economics</div>
            <div className="dept-card__name">Dept. of Health & Sports Management</div>
            <div className="dept-card__desc">Sports Management, Japanese Martial Arts</div>
          </div>
        </div>
        <h2>Faculty of Management</h2>
        <div className="dept-grid">
          <div className="dept-card">
            <div className="dept-card__faculty">Faculty of Management</div>
            <div className="dept-card__name">Department of Management</div>
            <div className="dept-card__desc">General Management, F&B Business, Digital Business, Entrepreneur, e-Sports/Anime, SDGs</div>
          </div>
          <div className="dept-card">
            <div className="dept-card__faculty">Faculty of Management</div>
            <div className="dept-card__name">Department of Global Business</div>
            <div className="dept-card__desc">Global Business, Airline Business courses</div>
          </div>
          <div className="dept-card">
            <div className="dept-card__faculty">Faculty of Management</div>
            <div className="dept-card__name">Dept. of Creative Production</div>
            <div className="dept-card__desc">Entertainment Management, Fashion Business</div>
          </div>
          <div className="dept-card">
            <div className="dept-card__faculty">Faculty of Management</div>
            <div className="dept-card__name">Dept. of Digital Business Management</div>
            <div className="dept-card__desc">Digital transformation, data-driven business strategy</div>
          </div>
        </div>
      </>
    ),
  },
  'admissions/graduate': {
    label: 'Admissions',
    title: 'Graduate School',
    image: '/images/jue_tokyo_campus.png',
    content: () => (
      <>
        <h2>Graduate School of Business</h2>
        <p>
          Located at our Tokyo Shibuya campus, the Graduate School offers Master's and Doctoral programs in
          Management, preparing students for leadership roles in global business.
        </p>
        <h2>Programs Offered</h2>
        <ul>
          <li><strong>Master of Management</strong> — Advanced business strategy, organizational leadership</li>
          <li><strong>Doctoral Program</strong> — Research-focused program for academic and industry research careers</li>
        </ul>
      </>
    ),
  },
  'admissions/international': {
    label: 'Admissions',
    title: 'International Students',
    image: '/images/jue_global_students.png',
    content: () => (
      <>
        <h2>Welcome to JUE</h2>
        <p>
          JUE is one of Japan's top universities for international students. With students from 40+ countries,
          we offer comprehensive support for international applicants, including Japanese language programs,
          cultural orientation, and dedicated visa support.
        </p>
        <h2>Why Choose JUE?</h2>
        <ul>
          <li>Uniquely diverse campus community</li>
          <li>Specialized courses like Esports & Anime Industry</li>
          <li>Comprehensive international student support</li>
          <li>Three campus locations across Japan</li>
          <li>Active career support and internship programs</li>
        </ul>
      </>
    ),
  },
  'admissions/events': {
    label: 'Admissions',
    title: 'Open Campus Events',
    image: '/images/jue_campus_main.png',
    content: () => (
      <>
        <h2>Visit Our Campuses</h2>
        <p>Experience JUE firsthand at our open campus events held throughout the year at all three locations.</p>
        <ul>
          <li><strong>April 12, 2026</strong> — Tokyo Shibuya Open Campus</li>
          <li><strong>May 18, 2026</strong> — Fukuoka Dazaifu Open Campus</li>
          <li><strong>June 8, 2026</strong> — Kobe Sannomiya Open Campus</li>
          <li><strong>July 20, 2026</strong> — Summer Open Campus (All Sites)</li>
        </ul>
      </>
    ),
  },
  'admissions/tuition': {
    label: 'Admissions',
    title: 'Tuition & Scholarships',
    image: '/images/jue_economics_class.png',
    content: () => (
      <>
        <h2>Tuition Information</h2>
        <p>JUE offers competitive tuition rates with various scholarship opportunities for both domestic and international students.</p>
        <h2>Scholarship Programs</h2>
        <ul>
          <li><strong>JUE Academic Excellence Scholarship</strong> — Merit-based tuition reduction</li>
          <li><strong>International Student Scholarship</strong> — For outstanding international applicants</li>
          <li><strong>Tsuzuki Group Scholarship</strong> — Financial support from the education group</li>
          <li><strong>JASSO Scholarships</strong> — Japan Student Services Organization support</li>
        </ul>
      </>
    ),
  },
  academics: {
    label: 'Academics',
    title: 'Academic Programs',
    image: '/images/jue_economics_class.png',
    content: () => (
      <>
        <h2>Two Faculties, Seven Departments</h2>
        <p>JUE's academic structure spans two major faculties with seven specialized departments, plus a graduate school.</p>
        <h2>Faculty of Economics</h2>
        <ul>
          <li><strong>Department of Economics</strong> — Japanese Economics, Global Contribution, Public Official</li>
          <li><strong>Department of Commerce</strong> — Accounting & Finance, Marketing, Hotel & Tourism, Airline Business</li>
          <li><strong>Department of Health & Sports Management</strong> — Sports Management, Japanese Martial Arts</li>
        </ul>
        <h2>Faculty of Management</h2>
        <ul>
          <li><strong>Department of Management</strong> — General Management, Digital Business, Entrepreneur, e-Sports/Anime, SDGs</li>
          <li><strong>Department of Global Business</strong> — International business and airline business</li>
          <li><strong>Department of Creative Production</strong> — Entertainment Management, Fashion Business</li>
          <li><strong>Department of Digital Business Management</strong> — Digital transformation and data strategy</li>
        </ul>
      </>
    ),
  },
  'academics/economics': {
    label: 'Academics',
    title: 'Faculty of Economics',
    image: '/images/jue_economics_class.png',
    content: () => (
      <>
        <h2>Faculty of Economics</h2>
        <p>The Faculty of Economics offers three departments focused on economics, commerce, and sports management.</p>
        <div className="dept-grid">
          <div className="dept-card"><div className="dept-card__faculty">Economics</div><div className="dept-card__name">Department of Economics</div><div className="dept-card__desc">Core economic theory, Japanese economic systems, global contribution, and public administration.</div></div>
          <div className="dept-card"><div className="dept-card__faculty">Commerce</div><div className="dept-card__name">Department of Commerce</div><div className="dept-card__desc">Accounting & finance, marketing strategy, hotel & tourism management, and airline business operations.</div></div>
          <div className="dept-card"><div className="dept-card__faculty">Sports</div><div className="dept-card__name">Health & Sports Management</div><div className="dept-card__desc">Sports management science, Japanese martial arts tradition, and health promotion.</div></div>
        </div>
      </>
    ),
  },
  'academics/management': {
    label: 'Academics',
    title: 'Faculty of Management',
    image: '/images/jue_tokyo_campus.png',
    content: () => (
      <>
        <h2>Faculty of Management</h2>
        <p>Our management faculty drives innovation with four forward-looking departments.</p>
        <div className="dept-grid">
          <div className="dept-card"><div className="dept-card__faculty">Management</div><div className="dept-card__name">Department of Management</div><div className="dept-card__desc">General management, F&B business, digital business, entrepreneur development, e-Sports/Anime industry, SDGs & environmental business.</div></div>
          <div className="dept-card"><div className="dept-card__faculty">Global</div><div className="dept-card__name">Department of Global Business</div><div className="dept-card__desc">International business strategy and airline business operations in a global context.</div></div>
          <div className="dept-card"><div className="dept-card__faculty">Creative</div><div className="dept-card__name">Creative Production</div><div className="dept-card__desc">Entertainment management and fashion business for Japan's creative industries.</div></div>
          <div className="dept-card"><div className="dept-card__faculty">Digital</div><div className="dept-card__name">Digital Business Management</div><div className="dept-card__desc">Digital transformation, AI-driven business strategy, and technology management.</div></div>
        </div>
      </>
    ),
  },
  'academics/graduate': {
    label: 'Academics',
    title: 'Graduate School of Business',
    image: '/images/jue_tokyo_campus.png',
    content: () => (
      <>
        <h2>Master's & Doctoral Programs</h2>
        <p>
          The Graduate School of Business, located at our Tokyo Shibuya campus, offers advanced programs
          in management for those seeking leadership careers and academic research positions.
        </p>
        <ul>
          <li><strong>Master of Management</strong> — 2-year program in advanced business strategy</li>
          <li><strong>Doctoral Program in Management</strong> — Research-focused doctoral studies</li>
        </ul>
      </>
    ),
  },
  'academics/study-abroad': {
    label: 'Academics',
    title: 'Study Abroad Programs',
    image: '/images/jue_global_students.png',
    content: () => (
      <>
        <h2>Study Abroad</h2>
        <p>JUE maintains exchange agreements with partner universities worldwide, providing students opportunities for short-term and semester-long study abroad experiences.</p>
        <h2>Partner Regions</h2>
        <ul>
          <li><strong>Asia</strong> — China, South Korea, Taiwan, Vietnam, Thailand, Philippines</li>
          <li><strong>Europe</strong> — UK, France, Germany, Finland</li>
          <li><strong>North America</strong> — USA, Canada</li>
          <li><strong>Oceania</strong> — Australia, New Zealand</li>
        </ul>
      </>
    ),
  },
  'academics/calendar': {
    label: 'Academics',
    title: 'Academic Calendar',
    image: '/images/jue_campus_main.png',
    content: () => (
      <>
        <h2>Academic Year 2026-2027</h2>
        <ul>
          <li><strong>April 5</strong> — Spring Semester Begins / Entrance Ceremony</li>
          <li><strong>July 20 – Sept 20</strong> — Summer Break</li>
          <li><strong>September 25</strong> — Fall Semester Begins</li>
          <li><strong>December 25 – Jan 7</strong> — Winter Break</li>
          <li><strong>February – March</strong> — Final Examinations</li>
          <li><strong>March 20</strong> — Graduation Ceremony</li>
        </ul>
      </>
    ),
  },
  research: {
    label: 'Research',
    title: 'Research at JUE',
    image: '/images/jue_economics_class.png',
    content: () => (
      <>
        <h2>Research Focus Areas</h2>
        <p>JUE faculty conduct research across economics, business, and management with focus on Asian economies, digital transformation, and global business.</p>
        <ul>
          <li>Asian Digital Economies & Fintech</li>
          <li>Sustainable Business & SDGs</li>
          <li>Global Supply Chain Management</li>
          <li>Creative Industries & Entertainment Economics</li>
          <li>Sports Economics & Health Management</li>
        </ul>
      </>
    ),
  },
  'research/centers': { label: 'Research', title: 'Research Centers', image: '/images/jue_economics_class.png', content: () => (<><h2>Research Centers</h2><p>JUE maintains several research centers focused on economic analysis, business innovation, and regional development in partnership with industry leaders.</p></>) },
  'research/faculty': { label: 'Research', title: 'Faculty Research', image: '/images/jue_economics_class.png', content: () => (<><h2>Faculty Research</h2><p>Our faculty members are active researchers publishing in leading journals on economics, management, and business strategy.</p></>) },
  'research/industry': { label: 'Research', title: 'Industry Collaboration', image: '/images/jue_tokyo_campus.png', content: () => (<><h2>Industry Partnerships</h2><p>JUE partners with companies across Japan for collaborative research, internship programs, and knowledge transfer initiatives.</p></>) },
  'student-life': {
    label: 'Student Life',
    title: 'Campus Life at JUE',
    image: '/images/jue_global_students.png',
    content: () => (
      <>
        <h2>A Vibrant Community</h2>
        <p>Life at JUE extends far beyond the classroom. Our three campuses offer diverse cultural experiences, from the historic temples of Dazaifu to the urban energy of Shibuya and the cosmopolitan atmosphere of Kobe.</p>
        <h2>Activities & Clubs</h2>
        <p>Students can join a variety of cultural clubs, sports teams, and academic societies.</p>
      </>
    ),
  },
  'student-life/clubs': { label: 'Student Life', title: 'Clubs & Activities', image: '/images/jue_global_students.png', content: () => (<><h2>Student Organizations</h2><p>JUE offers a wide range of clubs from traditional Japanese martial arts and cultural circles to modern e-sports teams and international exchange groups.</p></>) },
  'student-life/careers': { label: 'Student Life', title: 'Career Support', image: '/images/jue_graduation.png', content: () => (<><h2>Career Development</h2><p>JUE provides comprehensive career support including resume workshops, interview preparation, industry networking events, and job fairs with over 200 companies annually.</p></>) },
  'student-life/dorms': { label: 'Student Life', title: 'Dormitories', image: '/images/jue_campus_main.png', content: () => (<><h2>Student Housing</h2><p>JUE offers dormitory facilities at all three campuses with affordable rates, modern amenities, and community spaces for international and domestic students.</p></>) },
  'student-life/health': { label: 'Student Life', title: 'Health & Wellness', image: '/images/jue_campus_main.png', content: () => (<><h2>Student Wellbeing</h2><p>Each campus maintains health centers providing medical services, mental health counseling, and wellness programs for all students.</p></>) },
  news: {
    label: 'News',
    title: 'News & Events',
    image: '/images/jue_campus_main.png',
    content: () => (
      <>
        <h2>Latest News</h2>
        <ul>
          <li><strong>2026.03.22</strong> — JUE Tokyo campus welcomes largest international cohort from 40+ countries</li>
          <li><strong>2026.03.18</strong> — Faculty of Economics publishes study on Asian digital economies</li>
          <li><strong>2026.03.14</strong> — Esports & Anime Industry Course students launch award-winning game</li>
          <li><strong>2026.03.10</strong> — JUE signs exchange agreement with 5 European business schools</li>
          <li><strong>2026.03.06</strong> — Management students win Japan Entrepreneurship Challenge</li>
          <li><strong>2026.03.02</strong> — Fukuoka campus library renovation unveils new digital learning center</li>
        </ul>
        <h2>Upcoming Events</h2>
        <ul>
          <li><strong>2026.04.05</strong> — Spring Entrance Ceremony (All Campuses)</li>
          <li><strong>2026.04.12</strong> — Tokyo Shibuya Open Campus</li>
          <li><strong>2026.04.20</strong> — Symposium on Digital Business Innovation</li>
          <li><strong>2026.05.01</strong> — JUE Job Fair — 200+ Companies</li>
          <li><strong>2026.05.15</strong> — Dazaifu Campus Festival</li>
        </ul>
      </>
    ),
  },
}

export default function GenericPage() {
  const params = useParams()
  const path = params['*'] || 'about'
  const data = pageData[path] || pageData.about

  return (
    <div className="page">
      <div className="page__hero">
        <div className="page__hero-bg">
          <img src={data.image} alt={data.title} />
        </div>
        <div className="page__hero-overlay" />
        <div className="page__hero-content">
          <div className="page__hero-label">{data.label}</div>
          <h1 className="page__hero-title">{data.title}</h1>
        </div>
      </div>
      <div className="page__content">
        {data.content()}
      </div>
    </div>
  )
}
