import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const images = [
  'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=600&q=80',
  'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&q=80',
  'https://images.unsplash.com/photo-1589801258579-18e091f4cf28?w=600&q=80',
  'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&q=80',
  'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=600&q=80',
  'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&q=80',
]

export default function Gallery() {
  const trackRef = useRef(null)
  useEffect(() => {
    if (!trackRef.current) return
    const ctx = gsap.context(() => {
      gsap.to('.gallery__track', {
        x: () => -(trackRef.current.scrollWidth - window.innerWidth + 100),
        ease: 'none',
        scrollTrigger: {
          trigger: '.gallery',
          start: 'top top',
          end: () => `+=${trackRef.current.scrollWidth}`,
          scrub: 1,
          pin: true,
        },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="section-header" data-reveal>
          <div className="section-label"><span>07</span> Gallery</div>
          <h2 className="section-title">Iconic<br />Moments</h2>
        </div>
      </div>
      <div className="gallery__track" ref={trackRef}>
        {images.map((img, i) => (
          <div key={i} className="gallery__item">
            <img src={img} alt="" />
            <span className="gallery__num">0{i + 1}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
