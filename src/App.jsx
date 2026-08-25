import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Loader from './components/Loader'
import Header from './components/Header'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Pillars from './components/Pillars'
import Squad from './components/Squad'
import Fixtures from './components/Fixtures'
import Trophies from './components/Trophies'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './styles/App.css'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (loading) return
    const lenis = new Lenis({ duration: 1.3, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true })
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
    return () => lenis.destroy()
  }, [loading])

  useEffect(() => {
    if (loading) return
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) } })
    }, { threshold: 0.12 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [loading])

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" />}
      </AnimatePresence>
      {!loading && (
        <div className="app">
          <Header />
          <Hero />
          <Ticker />
          <Pillars />
          <Squad />
          <Fixtures />
          <Trophies />
          <Footer />
        </div>
      )}
    </>
  )
}

export default App
