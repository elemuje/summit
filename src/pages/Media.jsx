import { useEffect, useRef, useState } from 'react'
import { useReveal } from '../components/useReveal'
import styles from './Media.module.css'

const stats = [
  { target: 1000000, display: '1M+',   label: 'Media Impressions Expected' },
  { target: 1500,    display: '1,500+', label: 'Youths to be Trained' },
  { target: 200,     display: '200+',   label: 'Laptops to be Distributed' },
  { target: 3,       display: '3',      label: 'Intensive Training Days' },
  { target: 3000,    display: '3,000+', label: 'Youths Previously Trained' },
]

const channels = [
  {
    title: '📺 Pre-Event Publicity',
    items: [
      'Strategic billboard placements in high-traffic locations across the state',
      'Press releases distributed to major national and regional media houses',
      'Influencer campaigns targeting youth demographics across platforms',
      'Social media countdown campaigns with engaging, shareable content',
    ],
  },
  {
    title: '🎙️ Live Coverage',
    items: [
      'Television coverage on major broadcast networks',
      'Radio broadcasts and live interviews with speakers',
      'Live streaming on YouTube, Instagram, and TikTok',
      'On-site media interviews and press conferences',
    ],
  },
  {
    title: '📱 Social Media Dominance',
    items: [
      'Real-time Twitter/X updates and trending campaigns',
      'Instagram Reels and Stories throughout the event',
      'TikTok live sessions and participant spotlights',
      'LinkedIn coverage for professional and government stakeholders',
    ],
  },
  {
    title: '📰 Post-Event Exposure',
    items: [
      'Feature articles and news publications in major outlets',
      'Professional highlight videos and photo galleries',
      'Documentary-style recap for stakeholder distribution',
      'Sustained social media amplification for 30+ days post-event',
    ],
  },
]

function AnimatedStat({ target, display, label }) {
  const [val, setVal] = useState('0')
  const ran = useRef(false)
  const elRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !ran.current) {
        ran.current = true
        let start = 0
        const step = target / (2000 / 16)
        const timer = setInterval(() => {
          start = Math.min(start + step, target)
          if (target >= 1000000) setVal((start / 1000000).toFixed(1) + 'M+')
          else setVal(Math.floor(start).toLocaleString() + (display.includes('+') ? '+' : ''))
          if (start >= target) clearInterval(timer)
        }, 16)
      }
    }, { threshold: 0.3 })
    if (elRef.current) observer.observe(elRef.current)
    return () => observer.disconnect()
  }, [target, display])

  return (
    <div ref={elRef} className={`${styles.statCard} reveal`}>
      <span className={styles.statNum}>{val || '0'}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  )
}

export default function Media({ setPage }) {
  const ref = useReveal()

  return (
    <div ref={ref} className="section-wrap">
      <div className="section-header">
        <span className="section-tag">Media & Impact</span>
        <h2 className="section-title">Massive Reach,<br /><em>Measurable Impact</em></h2>
        <p className="section-subtitle">A comprehensive media strategy ensuring maximum visibility for all stakeholders — before, during, and after the summit.</p>
        <div className="divider" />
      </div>

      <div className={styles.statsGrid}>
        {stats.map((s, i) => <AnimatedStat key={i} {...s} />)}
      </div>

      <div className="section-header reveal" style={{ marginTop: '3rem', marginBottom: '2rem' }}>
        <span className="section-tag">Media Strategy</span>
        <h2 className="section-title">Our <em>Media Approach</em></h2>
        <div className="divider" />
      </div>

      <div className={`${styles.channels} reveal`}>
        {channels.map((c, i) => (
          <div key={i} className={styles.channel}>
            <h4>{c.title}</h4>
            <ul>
              {c.items.map((item, j) => <li key={j}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="section-header reveal" style={{ marginTop: '4rem', marginBottom: '2rem' }}>
        <span className="section-tag">Empowerment Framework</span>
        <h2 className="section-title">Beyond Knowledge — <em>Real Tools</em></h2>
        <div className="divider" />
      </div>

      <div className={`${styles.grid2} reveal`}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>💻 Empowerment Components</h3>
          <p className={styles.cardText}>High-performance laptop distribution program for outstanding participants. Tech toolkits including essential software and resource packages. Industry-recognized certification programs for skill validation. Ongoing mentorship access to professionals post-summit.</p>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>📋 Selection Criteria</h3>
          <p className={styles.cardText}>Demonstrated active participation throughout all three summit days. Clear evidence of interest and commitment to pursuing a digital career path. Performance assessment during training sessions by expert facilitators. Peer recommendations and community engagement scores.</p>
        </div>
      </div>

      <div className="cta-banner reveal">
        <h2>Be Part of the <span>1M+ Reach</span></h2>
        <p>Whether you attend, partner, or sponsor — you'll be part of a movement that shapes Kwara's digital future.</p>
        <div className="cta-banner-btns">
          <button className="btn-primary" onClick={() => setPage('register')}>Register Now</button>
          <button className="btn-outline" onClick={() => setPage('partnership')}>Partner With Us</button>
        </div>
      </div>

      <footer className="footer" style={{ marginTop: '4rem' }}>
        <p>© 2026 <span>Crypto, AI & Digital Empowerment Summit</span> · Kwara State, Nigeria</p>
      </footer>
    </div>
  )
}
