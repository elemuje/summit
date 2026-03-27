import { useReveal } from '../components/useReveal'
import styles from './Partnership.module.css'

const targets = [
  { icon: '🏛️', title: 'Government',      desc: 'Position as a technology-enabling leader. Gain direct access to 1,500+ motivated youth constituents while driving measurable development outcomes.' },
  { icon: '🏢', title: 'Corporations',    desc: 'Brand association with Nigeria\'s most talked-about tech event. Massive media exposure across TV, radio, billboards, and digital platforms.' },
  { icon: '🌍', title: 'Organizations',   desc: 'Amplify your mission through youth engagement. Showcase commitment to digital inclusion and economic empowerment at scale.' },
  { icon: '🚀', title: 'Tech Companies',  desc: 'Access 1,500 early adopters hungry to use your products. Demonstrate your tools, run workshops, and recruit top talent directly.' },
]

const tiers = [
  {
    cls: 'gold',
    badge: '🥇 Gold — Premier Sponsor',
    price: 'Custom',
    sub: 'Maximum brand impact & exclusive positioning',
    perks: ['Logo on all event materials & stage branding','Dedicated 30-min brand showcase slot','National media name mentions','VIP tables & speaker opportunity','Full social media amplification','Post-event documentary feature','Dedicated press conference slot'],
  },
  {
    cls: 'silver',
    badge: '🥈 Silver — Associate Sponsor',
    price: 'Custom',
    sub: 'Strong visibility across all channels',
    perks: ['Logo on selected event materials','15-min brand introduction segment','Regional media mentions','Reserved VIP seating','Social media brand posts','Highlight video appearance'],
  },
  {
    cls: 'bronze',
    badge: '🥉 Bronze — Supporting Sponsor',
    price: 'Custom',
    sub: 'Essential brand presence & recognition',
    perks: ['Logo on event programme','Brand mention at event','Social media acknowledgment','Reserved seating','Certificate of partnership'],
  },
]

const valueProps = [
  ['Direct Youth Engagement',  'Connect with 1,500+ motivated young people actively seeking opportunities and solutions'],
  ['National Media Coverage',  'Visibility across TV, radio, billboards, and digital platforms reaching 1M+ impressions'],
  ['Empowerment Association',  'Brand alignment with youth development, progress, and economic transformation'],
  ['Leadership Positioning',   'Public perception as a visionary, technology-enabled, forward-thinking organization'],
]

export default function Partnership({ setPage }) {
  const ref = useReveal()

  return (
    <div ref={ref} className="section-wrap">
      <div className="section-header">
        <span className="section-tag">Partnership & Sponsorship</span>
        <h2 className="section-title">Become a <em>Strategic Partner</em></h2>
        <p className="section-subtitle">Align your brand with innovation, youth empowerment, and the future of Nigeria's digital economy. This is more than sponsorship — it's legacy.</p>
        <div className="divider" />
      </div>

      <div className={`${styles.targets} reveal`}>
        {targets.map((t, i) => (
          <div key={i} className={styles.targetCard}>
            <span className={styles.targetIcon}>{t.icon}</span>
            <h3>{t.title}</h3>
            <p>{t.desc}</p>
          </div>
        ))}
      </div>

      <div className="section-header reveal" style={{ marginTop: '3rem', marginBottom: '2rem' }}>
        <span className="section-tag">Partnership Tiers</span>
        <h2 className="section-title">Select Your <em>Partnership Level</em></h2>
        <div className="divider" />
      </div>

      <div className={`${styles.tiers} reveal`}>
        {tiers.map((t, i) => (
          <div key={i} className={`${styles.tier} ${styles[t.cls]}`}>
            <span className={styles.tierBadge}>{t.badge}</span>
            <span className={styles.tierPrice}>{t.price} <small>Investment</small></span>
            <p className={styles.tierSub}>{t.sub}</p>
            <ul className={styles.tierPerks}>
              {t.perks.map((p, j) => <li key={j}>{p}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="section-header reveal" style={{ marginTop: '4rem', marginBottom: '2rem' }}>
        <span className="section-tag">Value Proposition</span>
        <h2 className="section-title">What You <em>Get</em></h2>
        <div className="divider" />
      </div>

      <div className={`${styles.tableWrap} reveal`}>
        <table className="impact-table">
          <thead><tr><th>Benefit</th><th>Description</th></tr></thead>
          <tbody>{valueProps.map(([a, b], i) => (
            <tr key={i}><td>{a}</td><td>{b}</td></tr>
          ))}</tbody>
        </table>
      </div>

      <div className="cta-banner reveal">
        <h2>Ready to <span>Partner With Us?</span></h2>
        <p>Contact us today to discuss your partnership package and secure your position at Nigeria's premier digital summit.</p>
        <div className="cta-banner-btns">
          <button className="btn-primary" onClick={() => setPage('contact')}>Contact Us Now</button>
        </div>
      </div>

      <footer className="footer" style={{ marginTop: '4rem' }}>
        <p>© 2026 <span>Crypto, AI & Digital Empowerment Summit</span> · Kwara State, Nigeria</p>
      </footer>
    </div>
  )
}
