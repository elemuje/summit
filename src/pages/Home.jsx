import { useReveal } from '../components/useReveal'
import { useCountdown } from '../components/useCountdown'
import styles from './Home.module.css'

export default function Home({ setPage }) {
  const ref = useReveal()
  const { d, h, m, s } = useCountdown()

  return (
    <div ref={ref}>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.orbs}>
          <div className={`${styles.orb} ${styles.orb1}`} />
          <div className={`${styles.orb} ${styles.orb2}`} />
          <div className={`${styles.orb} ${styles.orb3}`} />
        </div>

        <div className={styles.badge}>⚡ Official Event · Kwara State 2026</div>

        <h1 className={styles.title}>
          <span className={styles.titleCyan}>CRYPTOCURRENCY · AI · DIGITAL EMPOWERMENT</span>
          <span className={styles.titleGold}>SUMMIT 2026</span>
          <span className={styles.titleWhite}>West Africa's Premier Tech Convergence</span>
        </h1>

        <p className={styles.tagline}>"Building Tomorrow's Digital Economy, Today"</p>

        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
            May 5, 2026 · 3 Days
          </span>
          <span className={styles.metaItem}>
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            Kwara State, Nigeria
          </span>
          <span className={styles.metaItem}>
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            1,500+ Participants
          </span>
        </div>

        <div className={styles.btns}>
          <button className="btn-primary" onClick={() => setPage('register')}>🚀 Register Now</button>
          <button className="btn-outline" onClick={() => setPage('partnership')}>🤝 Become a Partner</button>
        </div>

        {/* Countdown */}
        <div className={styles.countdown}>
          <p className={styles.cdLabel}>⏱ Event Countdown</p>
          <div className={styles.cdGrid}>
            <div className={styles.cdItem}><span className={styles.cdNum}>{d}</span><span className={styles.cdUnit}>Days</span></div>
            <span className={styles.cdSep}>:</span>
            <div className={styles.cdItem}><span className={styles.cdNum}>{h}</span><span className={styles.cdUnit}>Hours</span></div>
            <span className={styles.cdSep}>:</span>
            <div className={styles.cdItem}><span className={styles.cdNum}>{m}</span><span className={styles.cdUnit}>Mins</span></div>
            <span className={styles.cdSep}>:</span>
            <div className={styles.cdItem}><span className={styles.cdNum}>{s}</span><span className={styles.cdUnit}>Secs</span></div>
          </div>
        </div>
      </section>

      {/* ── HIGHLIGHTS ── */}
      <div className={styles.highlights}>
        {[
          { icon: '👥', num: '1,500+', label: 'Participants Expected' },
          { icon: '📅', num: '3',      label: 'Days of Intensive Training' },
          { icon: '🎓', num: '4',      label: 'Specialized Learning Tracks' },
          { icon: '🌍', num: '1M+',    label: 'Media Reach Expected' },
          { icon: '💻', num: '200+',   label: 'Laptops to be Distributed' },
        ].map((h, i) => (
          <div key={i} className={`${styles.hCard} reveal`}>
            <span className={styles.hIcon}>{h.icon}</span>
            <span className={styles.hNum}>{h.num}</span>
            <span className={styles.hLabel}>{h.label}</span>
          </div>
        ))}
      </div>

      {/* ── PARTNERS ROW ── */}
      <div className={`${styles.partners} reveal`}>
        <p className={styles.partnersLabel}>Strategic Partners & Sponsors</p>
        <div className={styles.partnerLogos}>
          {['GOVT PARTNER','TECH SPONSOR','MEDIA PARTNER','NGO PARTNER','YOUR BRAND'].map(p => (
            <div key={p} className={styles.partnerPill}>{p}</div>
          ))}
        </div>
      </div>

      {/* ── CTA BANNER ── */}
      <div className="cta-banner reveal" style={{margin:'5rem 5% 0'}}>
        <h2>Shape <span>Kwara's Digital Future</span> With Us</h2>
        <p>Join Nigeria's most impactful technology summit — empowering 1,500+ youths, driving innovation, and establishing Kwara State as West Africa's digital hub.</p>
        <div className="cta-banner-btns">
          <button className="btn-primary" onClick={() => setPage('register')}>Register Now</button>
          <button className="btn-outline" onClick={() => setPage('about')}>Learn More</button>
        </div>
      </div>

      <footer className="footer" style={{marginTop:'4rem'}}>
        <p>© 2026 <span>Crypto, AI & Digital Empowerment Summit</span> · Kwara State, Nigeria · All Rights Reserved</p>
      </footer>
    </div>
  )
}
