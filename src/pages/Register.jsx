import { useState } from 'react'
import { useReveal } from '../components/useReveal'
import Modal from '../components/Modal'
import styles from './Register.module.css'

const benefits = [
  { icon: '🎓', title: 'Industry Certification',  desc: 'Receive internationally recognized certificates validating your digital skills across chosen tracks.' },
  { icon: '🧑‍🏫', title: 'Expert Mentorship',     desc: 'Access to ongoing guidance from seasoned industry professionals and tech leaders beyond the summit.' },
  { icon: '💻', title: 'Empowerment Tools',       desc: 'Outstanding participants receive laptops, tech toolkits, and resources to launch their digital careers.' },
  { icon: '🌐', title: 'Powerful Network',        desc: 'Connect with 1,500+ tech-forward peers, government officials, and investors all in one transformative space.' },
  { icon: '💡', title: 'Practical Skill Tracks',  desc: 'Choose from AI Mastery, Crypto & Trading, Blockchain Dev, or Digital Skills — all hands-on and career-ready.' },
]

export default function Register() {
  const ref = useReveal()
  const [form, setForm] = useState({ name: '', email: '', phone: '', state: '', track: '', occupation: '', source: '' })
  const [modal, setModal] = useState(null)

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const submit = () => {
    if (!form.name.trim()) { alert('Please enter your full name.'); return }
    if (!form.email.trim()) { alert('Please enter your email address.'); return }
    setModal({ title: '🎉 Registration Confirmed!', message: `Thank you, ${form.name}! Your spot at the Crypto, AI & Digital Empowerment Summit 2026 is confirmed. We'll send further details to your email soon.` })
    setForm({ name: '', email: '', phone: '', state: '', track: '', occupation: '', source: '' })
  }

  return (
    <div ref={ref} className="section-wrap">
      <Modal {...modal} onClose={() => setModal(null)} />

      <div className="section-header">
        <span className="section-tag">Registration</span>
        <h2 className="section-title">Join the <em>Summit 2026</em></h2>
        <p className="section-subtitle">Secure your place at Nigeria's most impactful technology summit. Registration is open to all eligible participants.</p>
        <div className="divider" />
      </div>

      <div className={styles.layout}>
        {/* Benefits */}
        <div className={styles.benefits}>
          <h3 className={styles.benefitsTitle}>Why Attend?</h3>
          {benefits.map((b, i) => (
            <div key={i} className={`${styles.benefitItem} reveal`}>
              <div className={styles.benefitIcon}>{b.icon}</div>
              <div>
                <h4>{b.title}</h4>
                <p>{b.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className={`${styles.formBox} reveal`}>
          <p className={styles.formTitle}>🚀 Register for Summit 2026</p>

          <div className="form-group">
            <label>Full Name *</label>
            <input type="text" placeholder="Enter your full name" value={form.name} onChange={set('name')} />
          </div>
          <div className="form-group">
            <label>Email Address *</label>
            <input type="email" placeholder="your@email.com" value={form.email} onChange={set('email')} />
          </div>
          <div className="form-group">
            <label>Phone Number *</label>
            <input type="tel" placeholder="+234 000 000 0000" value={form.phone} onChange={set('phone')} />
          </div>
          <div className="form-group">
            <label>State of Residence</label>
            <input type="text" placeholder="e.g., Kwara, Lagos, Abuja..." value={form.state} onChange={set('state')} />
          </div>
          <div className="form-group">
            <label>Area of Interest *</label>
            <select value={form.track} onChange={set('track')}>
              <option value="" disabled>Select your primary track</option>
              <option>Track A — AI Mastery</option>
              <option>Track B — Crypto &amp; Trading</option>
              <option>Track C — Blockchain Development</option>
              <option>Track D — Digital Skills &amp; Remote Work</option>
              <option>General Attendance (All Tracks)</option>
            </select>
          </div>
          <div className="form-group">
            <label>Occupation</label>
            <select value={form.occupation} onChange={set('occupation')}>
              <option value="" disabled>Select your occupation</option>
              <option>Student (University/Polytechnic)</option>
              <option>Young Entrepreneur / Startup Founder</option>
              <option>Tech Enthusiast / Beginner</option>
              <option>Freelancer / Remote Worker</option>
              <option>SME Owner</option>
              <option>Government Official</option>
              <option>Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>How did you hear about us?</label>
            <select value={form.source} onChange={set('source')}>
              <option value="" disabled>Select an option</option>
              <option>Social Media</option>
              <option>Television / Radio</option>
              <option>Billboard / Outdoor Advertising</option>
              <option>Friend / Colleague</option>
              <option>Online Search</option>
              <option>Other</option>
            </select>
          </div>

          <button className="form-submit" onClick={submit}>⚡ Confirm My Registration</button>
          <p className={styles.disclaimer}>By registering, you agree to receive summit communications. Your information is secure and will never be shared with third parties.</p>
        </div>
      </div>

      <footer className="footer" style={{ marginTop: '4rem' }}>
        <p>© 2026 <span>Crypto, AI & Digital Empowerment Summit</span> · Kwara State, Nigeria</p>
      </footer>
    </div>
  )
}
