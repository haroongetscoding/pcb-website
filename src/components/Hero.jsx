import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero__word', { y: 100, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.9, ease: 'power4.out', delay: 0.2 })
      gsap.fromTo('.hero__sub', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: 0.8 })
      gsap.fromTo('.hero__cta', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 1 })
      gsap.to('.hero__star-img', { rotation: 360, duration: 120, ease: 'none', repeat: -1 })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section className="hero" id="home" ref={ref}>
      <div className="hero__star">
        <img src="/pcb-star-white.png" alt="" className="hero__star-img" />
      </div>
      <div className="hero__glow" />
      <div className="hero__content">
        <p className="eyebrow">Pakistan Men's National Team</p>
        <h1 className="hero__title">
          {'Green shirts.'.split(' ').map((w, i) => <span key={i} className="hero__word">{w} </span>)}
          <br />
          {'Full '.split(' ').map((w, i) => <span key={i} className="hero__word">{w}</span>)}
          <span className="hero__word hero__word--green">throttle.</span>
        </h1>
        <p className="hero__sub">From the tape-ball lanes of Lyari to the lights of the National Stadium — this is where Pakistan's next spell is being planned, over by over.</p>
        <div className="hero__cta">
          <a href="#squad" className="btn btn--solid">View the squad</a>
          <a href="#fixtures" className="btn btn--ghost">Upcoming fixtures</a>
        </div>
      </div>
      <div className="hero__scroll"><span className="hero__scroll-bar" />Scroll</div>
    </section>
  )
}
