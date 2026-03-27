import styles from './Modal.module.css'

export default function Modal({ title, message, onClose }) {
  if (!title) return null
  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.box} onClick={e => e.stopPropagation()}>
        <div className={styles.icon}>✅</div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.msg}>{message}</p>
        <button className={styles.close} onClick={onClose}>Close</button>
      </div>
    </div>
  )
}
