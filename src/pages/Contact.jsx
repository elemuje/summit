import { useState } from 'react'
import { useReveal } from '../components/useReveal'
import Modal from '../components/Modal'
import styles from './Contact.module.css'

const contactItems = [
  { icon: '📧', label: 'Email',           value: 'Likemindsdigitals2026@gmail.com' },
  { icon: '📞', label: 'Phone / WhatsApp', value: '08143399914' },
  { icon: '📍', label: 'Location',        value: 'Kwara State, Nigeria' },
  { icon: '📅', label: 'Event Date',      value: 'May 5, 2026 · 3 Days' },
]

const socials = [
  { label: 'X', symbol: '𝕏' },
  { label: 'Instagram', symbol: '📸' },
  { label: 'Facebook',  symbol: 'f' },
  { label: 'LinkedIn',  symbol: 'in' },
  { label: 'YouTube',   symbol: '▶' },
  { label: 'TikTok',    symbol: '♪' },
]

export default function Contact() {
  const ref = useReveal()
  const [form, setForm]   = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [modal, setModal] = useState(null)

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const submit = () => {
    if (!form.name.trim() || !form.email.trim()) {
      alert('Please fill in your name and email.')
      return
    }
    setModal({ title: '📨 Message Received!', message: 'Thank you for reaching out! Our team will respond to your inquiry within 24–48 hours. We look forward to connecting with you.' })
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <div ref={ref} className="section-wrap">
      <Modal {...modal} onClose={() => setModal(null)} />

      <div className="section-header">
        <span className="section-tag">Get In Touch</span>
        <h2 className="section-title">Contact <em>The Team</em></h2>
        <p className="section-subtitle">Have questions about registration, partnership, or logistics? Our team is ready to assist you.</p>
        <div className="divider" />
      </div>

      <div className={styles.layout}>
        {/* Info column */}
        <div className={styles.info}>
          {contactItems.map((c, i) => (
            <div key={i} className={`${styles.contactItem} reveal`}>
              <div className={styles.contactIcon}>{c.icon}</div>
              <div>
                <h4>{c.label}</h4>
                <p>{c.value}</p>
              </div>
            </div>
          ))}

          <div className="reveal" style={{ marginTop: '1rem' }}>
            <p className={styles.socialLabel}>Follow the Summit</p>
            <div className={styles.socials}>
              {socials.map((s, i) => (
                <a key={i} href="#" className={styles.socialBtn} title={s.label} onClick={e => e.preventDefault()}>
                  {s.symbol}
                </a>
              ))}
            </div>
          </div>

          <div className={`${styles.quickCard} reveal`}>
            <h3>⚡ Quick Contacts</h3>
            <p>For <strong>registration queries</strong> — Email or WhatsApp us directly.</p>
            <p>For <strong>partnership inquiries</strong> — Call or email for a formal proposal discussion.</p>
            <p>For <strong>media accreditation</strong> — Contact us at least 2 weeks before the event.</p>
          </div>
        </div>

        {/* Form column */}
        <div className={`${styles.formBox} reveal`}>
          <p className={styles.formTitle}>📬 Send Us a Message</p>

          <div className="form-group">
            <label>Full Name *</label>
            <input type="text" placeholder="Your full name" value={form.name} onChange={set('name')} />
          </div>
          <div className="form-group">
            <label>Email Address *</label>
            <input type="email" placeholder="your@email.com" value={form.email} onChange={set('email')} />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" placeholder="+234 000 000 0000" value={form.phone} onChange={set('phone')} />
          </div>
          <div className="form-group">
            <label>Subject *</label>
            <select value={form.subject} onChange={set('subject')}>
              <option value="" disabled>What is this regarding?</option>
              <option>Registration Inquiry</option>
              <option>Partnership / Sponsorship</option>
              <option>Media Accreditation</option>
              <option>Speaking Opportunity</option>
              <option>General Inquiry</option>
            </select>
          </div>
          <div className="form-group">
            <label>Message *</label>
            <textarea placeholder="Tell us how we can help you..." value={form.message} onChange={set('message')} />
          </div>

          <button className="form-submit" onClick={submit}>📨 Send Message</button>
        </div>
      </div>

      <footer className="footer" style={{ marginTop: '4rem' }}>
        <p>
          © 2026 <span>Crypto, AI & Digital Empowerment Summit</span> · Kwara State, Nigeria ·{' '}
          <a href="mailto:Likemindsdigitals2026@gmail.com">Likemindsdigitals2026@gmail.com</a>
        </p>
      </footer>
    </div>
  )
}
