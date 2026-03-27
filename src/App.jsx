import { useState, useEffect } from 'react'
import Navbar   from './components/Navbar'
import Home        from './pages/Home'
import About       from './pages/About'
import Program     from './pages/Program'
import Register    from './pages/Register'
import Partnership from './pages/Partnership'
import Media       from './pages/Media'
import Contact     from './pages/Contact'

const PAGES = {
  home:        Home,
  about:       About,
  program:     Program,
  register:    Register,
  partnership: Partnership,
  media:       Media,
  contact:     Contact,
}

export default function App() {
  const [page, setPage] = useState('home')

  // Scroll to top on every page change
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [page])

  const Page = PAGES[page] ?? Home

  return (
    <>
      {/* Fixed decorative grid */}
      <div className="grid-bg" />

      {/* Sticky nav */}
      <Navbar page={page} setPage={setPage} />

      {/* Page content */}
      <main key={page}>
        <Page setPage={setPage} />
      </main>
    </>
  )
}
