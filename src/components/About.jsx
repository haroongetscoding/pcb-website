import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function About() {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.about__word', { opacity: 0.08 }, { opacity: 1, stagger: 0.02, scrollTrigger: { trigger: '.about__text', start: 'top 70%', end: 'bottom 40%', scrub: 1 } })
      gsap.fromTo('.about__stat', { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, scrollTrigger: { trigger: '.about__stats', start: 'top 85%' } })
    }, ref)
    return () => ctx.revert()
  }, [])

  const text = "The Pakistan Cricket Board is the governing body for cricket in Pakistan. Responsible for organizing international and domestic cricket, nurturing talent, and promoting the sport across the nation since 1948."

  return (
    <section className="about" id="about" ref={ref}>
      <div className="container">
        <div className="about__label" data-reveal><span>01</span> About PCB</div>
        <p className="about__text">
          {text.split(' ').map((w, i) => <span key={i} className="about__word">{w} </span>)}
        </p>
        <div className="about__stats">
          {[
            { num: '1948', label: 'Founded' },
            { num: '76+', label: 'Years of Cricket' },
            { num: '3', label: 'Test Nations Beaten' },
            { num: '1992', label: 'World Cup Winners' },
          ].map((s, i) => (
            <div key={i} className="about__stat">
              <strong>{s.num}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
