import { useState, useEffect } from 'react'

const EVENT_DATE = new Date('2026-05-05T09:00:00')

function calc() {
  const diff = EVENT_DATE - new Date()
  if (diff <= 0) return { d: '00', h: '00', m: '00', s: '00' }
  const fmt = n => String(Math.floor(n)).padStart(2, '0')
  return {
    d: fmt(diff / 86400000),
    h: fmt((diff % 86400000) / 3600000),
    m: fmt((diff % 3600000) / 60000),
    s: fmt((diff % 60000) / 1000),
  }
}

export function useCountdown() {
  const [time, setTime] = useState(calc)
  useEffect(() => {
    const t = setInterval(() => setTime(calc()), 1000)
    return () => clearInterval(t)
  }, [])
  return time
}
