import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const nav = ['Squad', 'Fixtures', 'Legacy', 'Contact']

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header className="hdr">
        <div className="hdr__inner">
          <a href="#" className="hdr__logo">
            <img src="/pcb-circular.png" alt="PCB" className="hdr__logo-img" />
            <span className="hdr__logo-text">Pakistan Cricket</span>
          </a>
          <nav className="hdr__nav">
            {nav.map(n => <a key={n} href={`#${n.toLowerCase()}`} className="hdr__link">{n}</a>)}
          </nav>
          <button className={`hdr__burger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="overlay-menu" initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }} animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }} exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }} transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}>
            <div className="overlay-menu__inner">
              {nav.map((n, i) => (
                <motion.a key={n} href={`#${n.toLowerCase()}`} className="overlay-menu__link" onClick={() => setMenuOpen(false)} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.04 }}>
                  <span className="overlay-menu__num">0{i + 1}</span> {n}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
