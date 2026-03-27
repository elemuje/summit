import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

const LINKS = [
  { id: 'home',        label: 'Home' },
  { id: 'about',       label: 'About' },
  { id: 'program',     label: 'Program' },
  { id: 'media',       label: 'Media' },
  { id: 'partnership', label: 'Partners' },
  { id: 'contact',     label: 'Contact' },
]

export default function Navbar({ page, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu when page changes
  useEffect(() => { setMenuOpen(false) }, [page])

  const navigate = (id) => {
    setPage(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.logo}>
          CRYPTO · AI · SUMMIT
          <span>Kwara State, Nigeria · May 2026</span>
        </div>

        <ul className={styles.links}>
          {LINKS.map(l => (
            <li key={l.id}>
              <button
                className={`${styles.link} ${page === l.id ? styles.active : ''}`}
                onClick={() => navigate(l.id)}
              >
                {l.label}
              </button>
            </li>
          ))}
          <li>
            <button className={`${styles.link} ${styles.cta}`} onClick={() => navigate('register')}>
              Register
            </button>
          </li>
        </ul>

        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ''}`}>
        <ul>
          {LINKS.map(l => (
            <li key={l.id}>
              <button onClick={() => navigate(l.id)}>{l.label}</button>
            </li>
          ))}
          <li className={styles.mobileRegister}>
            <button onClick={() => navigate('register')}>⚡ Register Now</button>
          </li>
        </ul>
      </div>
    </>
  )
}
