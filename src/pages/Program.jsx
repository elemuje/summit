import { useState } from 'react'
import { useReveal } from '../components/useReveal'
import styles from './Program.module.css'

const days = [
  {
    label: 'Day 1 — Policy & Awareness',
    theme: '🏛 Theme: Understanding the Digital Economy & Regulatory Environment',
    sessions: [
      { time: 'Session 01', dur: '1 hour',   title: 'Opening Ceremony',                  desc: 'Welcome address, program overview, speaker introductions, and setting the tone for a transformative 3-day experience.' },
      { time: 'Session 02', dur: '1 hour',   title: 'Keynote: Future of Digital Economy', desc: 'Global and Nigerian perspectives on cryptocurrency and AI — where we are, where we\'re going, and how Kwara fits in.' },
      { time: 'Session 03', dur: '1.5 hrs',  title: 'Introduction to Cryptocurrency',     desc: 'Blockchain fundamentals, real-world use cases across sectors, and how digital currencies are reshaping the global economy.' },
      { time: 'Session 04', dur: '1.5 hrs',  title: 'Panel: Regulation & Security Dialogue', desc: 'Legal frameworks, digital rights, and a productive dialogue between law enforcement, regulators (EFCC, CBN, NCC), and citizens.' },
      { time: 'Session 05', dur: '1 hour',   title: 'Cybersecurity Awareness',            desc: 'Scam identification, wallet security best practices, and protection strategies for digital asset holders.' },
    ],
  },
  {
    label: 'Day 2 — Technical Training',
    theme: '⚙️ Theme: Skills Acquisition & Practical Learning',
    sessions: [
      { time: 'Morning',  dur: 'Track Selection', title: 'Track Selection & Orientation', desc: 'Participants select their specialized learning track based on interest and career goals. Expert trainers brief each group.' },
      { time: 'Main',     dur: 'Full Day',         title: 'Parallel Track Workshops',      desc: 'Deep-dive hands-on training across 4 specialized tracks simultaneously. All sessions are practical, tool-based, and industry-relevant.' },
      { time: 'Evening',  dur: '1.5 hrs',          title: 'Cross-Track Networking & Showcase', desc: 'Participants from all tracks convene to share learnings, build connections, and explore collaboration opportunities.' },
    ],
  },
  {
    label: 'Day 3 — Empowerment & Closing',
    theme: '🏆 Theme: From Learning to Earning & Real Impact',
    sessions: [
      { time: 'Session 01', dur: '1 hour',  title: 'Career & Opportunity Session',     desc: 'Pathways in AI and crypto — building a sustainable tech career, identifying opportunities, and connecting with industry professionals.' },
      { time: 'Session 02', dur: '1.5 hrs', title: 'Startup & Innovation Showcase',    desc: 'Participant presentations, expert feedback, and identification of breakthrough ideas for incubation and continued support.' },
      { time: 'Session 03', dur: '2 hours', title: 'Empowerment Segment ⭐',           desc: 'The summit\'s signature moment — laptop distribution to outstanding participants, recognition of top performers, and tech toolkit disbursement.' },
      { time: 'Session 04', dur: '1 hour',  title: 'Mentorship & Next Steps',          desc: 'Post-event support structures, community building, and connecting participants with mentors for ongoing professional development.' },
      { time: 'Closing',    dur: '1 hour',  title: 'Closing Ceremony & Certification', desc: 'Certificate presentation to all participants, final keynote remarks, media coverage, and celebration of collective achievement.' },
    ],
  },
]

const tracks = [
  { icon: '🤖', label: 'Track A', name: 'AI Mastery',       color: 'gold', topics: ['ChatGPT & AI tools','Business productivity automation','Content creation with AI','AI for entrepreneurs'] },
  { icon: '₿',  label: 'Track B', name: 'Crypto & Trading', color: 'cyan', topics: ['Wallet setup & management','Exchange platforms','Risk management strategies','Trading fundamentals'] },
  { icon: '⛓️', label: 'Track C', name: 'Blockchain Dev',   color: 'green', topics: ['Smart contracts overview','Web3 opportunities','Development basics','DeFi fundamentals'] },
  { icon: '💼', label: 'Track D', name: 'Digital Skills',   color: 'red',  topics: ['Remote work opportunities','Digital marketing','Online monetization','Freelancing platforms'] },
]

export default function Program({ setPage }) {
  const [activeDay, setActiveDay] = useState(0)
  const ref = useReveal()

  return (
    <div ref={ref} className="section-wrap">
      <div className="section-header">
        <span className="section-tag">3-Day Program</span>
        <h2 className="section-title">Summit <em>Agenda & Schedule</em></h2>
        <p className="section-subtitle">A progressive learning model — from policy awareness to technical mastery to real empowerment.</p>
        <div className="divider" />
      </div>

      <div className={styles.tabs}>
        {days.map((d, i) => (
          <button
            key={i}
            className={`${styles.tab} ${activeDay === i ? styles.tabActive : ''}`}
            onClick={() => setActiveDay(i)}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div className={styles.dayContent}>
        <p className={styles.theme}>{days[activeDay].theme}</p>

        <div className={styles.sessions}>
          {days[activeDay].sessions.map((s, i) => (
            <div key={i} className={`${styles.sessionRow} reveal`}>
              <div className={styles.sessionTime}>
                <span>{s.time}</span>
                <small>{s.dur}</small>
              </div>
              <div className={styles.sessionCard}>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {activeDay === 1 && (
          <div className={`${styles.tracks} reveal`}>
            {tracks.map((t, i) => (
              <div key={i} className={`${styles.track} ${styles['t_'+t.color]}`}>
                <span className={styles.trackIcon}>{t.icon}</span>
                <span className={styles.trackLabel}>{t.label}</span>
                <div className={styles.trackName}>{t.name}</div>
                <ul className={styles.trackTopics}>
                  {t.topics.map((tp, j) => <li key={j}>{tp}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="cta-banner reveal">
        <h2>Reserve Your <span>Spot Today</span></h2>
        <p>Spaces are limited to 1,500 participants. Secure your place in this historic summit.</p>
        <div className="cta-banner-btns">
          <button className="btn-primary" onClick={() => setPage('register')}>Register Now — Free</button>
        </div>
      </div>

      <footer className="footer" style={{marginTop:'4rem'}}>
        <p>© 2026 <span>Crypto, AI & Digital Empowerment Summit</span> · Kwara State, Nigeria</p>
      </footer>
    </div>
  )
}
