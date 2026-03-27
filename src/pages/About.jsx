import { useReveal } from '../components/useReveal'
import styles from './About.module.css'

const challenges = [
  { color: 'gold', title: '🔒 Security Challenges', items: ['Increasing harassment by law enforcement due to crypto misunderstandings','Digital profiling of tech-savvy youths','Absence of citizen-security communication channels'] },
  { color: 'cyan', title: '📉 Economic Challenges', items: ['Limited access to digital skills despite high youth unemployment','Missed blockchain opportunities in agriculture & fintech','Lack of state-level digital innovation frameworks'] },
  { color: 'green', title: '⚖️ Regulatory Gaps',   items: ['Misinterpretation of cryptocurrency regulations by enforcement','Limited EFCC, CBN, and NCC awareness','No structured government-backed sensitization programs'] },
  { color: 'red',  title: '🌐 Global Competitiveness', items: ['Global economy rapidly shifting toward AI-driven models','Nigeria risks falling behind in digital transformation','Kwara State positioned to lead this national imperative'] },
]

const impact = [
  ['Economic Development',  'Reduced unemployment through digital entrepreneurship'],
  ['Security Enhancement',  'Improved security agency-citizen relations'],
  ['Investment Climate',    'Increased investor confidence in the state'],
  ['National Recognition',  'Positioning Kwara as a model for technology adoption'],
  ['Policy Foundation',     'Groundwork for future digital economy policies'],
]

export default function About({ setPage }) {
  const ref = useReveal()

  return (
    <div ref={ref} className="section-wrap">
      <div className="section-header">
        <span className="section-tag">About the Summit</span>
        <h2 className="section-title">Vision, Mission &amp; <em>Strategic Purpose</em></h2>
        <p className="section-subtitle">A transformative 3-day initiative strategically designed to position Kwara State as the premier digital innovation hub in West Africa.</p>
        <div className="divider" />
      </div>

      <div className={`${styles.grid2} reveal`}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>🔭 Our Vision</h3>
          <p className={styles.cardText}>To establish Kwara State as the premier center for digital innovation, blockchain adoption, and artificial intelligence readiness in West Africa — setting a national benchmark for technology-driven governance and youth empowerment.</p>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>🎯 Our Mission</h3>
          <p className={styles.cardText}>Create widespread attention and engagement through strategic national media coverage across television, radio, and digital platforms — combined with comprehensive social media amplification and influencer partnerships that drive measurable impact.</p>
        </div>
      </div>

      <div className="section-header reveal" style={{marginTop:'4rem'}}>
        <span className="section-tag">Strategic Overview</span>
        <h2 className="section-title">Why This <em>Summit Matters</em></h2>
        <div className="divider" />
      </div>

      <div className={`${styles.challenges} reveal`}>
        {challenges.map((c, i) => (
          <div key={i} className={`${styles.challenge} ${styles['c_'+c.color]}`}>
            <h4 className={styles.challengeTitle}>{c.title}</h4>
            <ul className={styles.challengeList}>
              {c.items.map((item, j) => <li key={j}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="section-header reveal" style={{marginTop:'5rem'}}>
        <span className="section-tag">Long-Term Impact</span>
        <h2 className="section-title">Expected <em>Impact Goals</em></h2>
        <div className="divider" />
      </div>

      <div className={`${styles.tableWrap} reveal`}>
        <table className="impact-table">
          <thead><tr><th>Impact Area</th><th>Expected Outcome</th></tr></thead>
          <tbody>{impact.map(([a, b], i) => (
            <tr key={i}><td>{a}</td><td>{b}</td></tr>
          ))}</tbody>
        </table>
      </div>

      <div className="cta-banner reveal">
        <h2>Ready to Be Part of <span>History?</span></h2>
        <p>Join us in establishing Kwara State as West Africa's digital innovation capital.</p>
        <div className="cta-banner-btns">
          <button className="btn-primary" onClick={() => setPage('register')}>Register for the Summit</button>
        </div>
      </div>

      <footer className="footer" style={{marginTop:'4rem'}}>
        <p>© 2026 <span>Crypto, AI & Digital Empowerment Summit</span> · Kwara State, Nigeria</p>
      </footer>
    </div>
  )
}
