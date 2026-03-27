import { useEffect, useRef } from 'react'

/**
 * Attach to a container ref — all .reveal children inside it
 * will animate in when they enter the viewport.
 */
export function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const check = () => {
      const els = ref.current?.querySelectorAll('.reveal:not(.visible)') ?? []
      els.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 60) {
          el.classList.add('visible')
        }
      })
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])

  return ref
}
