import { useState, useRef, useEffect } from 'react'

const PLAYERS = [
  { name: 'Babar Azam', age: 31, role: 'Batter', detail: 'Top-order Batter', num: 56, img: '/babar-azam.jpeg' },
  { name: 'Mohammad Rizwan', age: 34, role: 'Wicketkeeper', detail: 'Wicketkeeper Batter', num: 1 },
  { name: 'Salman Agha', age: 32, role: 'All-rounder', detail: 'All-rounder · Captain', num: 99 },
  { name: 'Shan Masood', age: 36, role: 'Batter', detail: 'Opening Batter · Test Capt.', num: 33 },
  { name: 'Fakhar Zaman', age: 35, role: 'Batter', detail: 'Opening Batter', num: 21 },
  { name: 'Sahibzada Farhan', age: 30, role: 'Batter', detail: 'Top-order Batter', num: 51 },
  { name: 'Saim Ayub', age: 24, role: 'All-rounder', detail: 'All-rounder', num: 63 },
  { name: 'Imam-ul-Haq', age: 30, role: 'Batter', detail: 'Top-order Batter', num: 12 },
  { name: 'Faheem Ashraf', age: 32, role: 'All-rounder', detail: 'Bowling All-rounder', num: 15 },
  { name: 'Abdullah Shafique', age: 26, role: 'Batter', detail: 'Top-order Batter', num: 45 },
  { name: 'Saud Shakeel', age: 30, role: 'Batter', detail: 'Middle-order Batter', num: 23 },
  { name: 'Usman Khan', age: 30, role: 'Wicketkeeper', detail: 'Wicketkeeper Batter', num: 88 },
  { name: 'Abdul Samad', age: 28, role: 'Batter', detail: 'Middle-order Batter', num: 28 },
  { name: 'Khawaja Nafay', age: 23, role: 'Wicketkeeper', detail: 'Wicketkeeper Batter', num: 77 },
  { name: 'Hassan Khan', age: 27, role: 'Bowler', detail: 'Left-arm Orthodox', num: 16 },
  { name: 'Salman Fayyaz', age: 28, role: 'Bowler', detail: 'Bowler', num: 34 },
]

const ROLE_COLOR = { Batter: '#d4af37', Bowler: '#c8102e', 'All-rounder': '#17c46e', Wicketkeeper: '#8fae9f' }

function Monogram({ name, color }) {
  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('')
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="46" fill="none" stroke={color} strokeOpacity="0.35" strokeWidth="1" />
      <text x="50" y="58" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="34" fill={color} fillOpacity="0.85">{initials}</text>
    </svg>
  )
}

export default function Squad() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [activeCard, setActiveCard] = useState(null)
  const gridRef = useRef(null)
  const sectionRef = useRef(null)

  const filtered = activeFilter === 'all' ? PLAYERS : PLAYERS.filter(p => p.role === activeFilter)

  useEffect(() => {
    if (!sectionRef.current) return
    const el = sectionRef.current
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--spot-x', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%')
      el.style.setProperty('--spot-y', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%')
    }
    el.addEventListener('mousemove', onMove)
    return () => el.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section className="squad-section" id="squad" ref={sectionRef}>
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow">The squad — hover to inspect</p>
            <h2 className="section-title">Who's<br />taking the field.</h2>
          </div>
          <p className="section-copy">Sixteen players across the current white-ball and red-ball setups. Let your cursor rest on a name — the board lights it up.</p>
        </div>
        <div className="filters reveal">
          {['all', 'Batter', 'Bowler', 'All-rounder', 'Wicketkeeper'].map(f => (
            <button key={f} className={`filter-btn ${activeFilter === f ? 'active' : ''}`} onClick={() => { setActiveFilter(f); setActiveCard(null) }}>
              {f === 'all' ? 'All Roles' : f === 'Batter' ? 'Batters' : f === 'Bowler' ? 'Bowlers' : f === 'All-rounder' ? 'All-rounders' : 'Wicketkeepers'}
            </button>
          ))}
        </div>
        <div className={`squad-grid reveal ${activeCard !== null ? 'dimming' : ''}`} ref={gridRef}>
          {filtered.map((p) => {
            const color = ROLE_COLOR[p.role]
            return (
              <div key={p.name} className={`card ${activeCard === p.name ? 'active' : ''}`} onClick={() => setActiveCard(activeCard === p.name ? null : p.name)}>
                <div className="card__number">{p.num}</div>
                {p.img ? (
                  <div className="card__photo"><img src={p.img} alt={p.name} /></div>
                ) : (
                  <div className="card__monogram"><Monogram name={p.name} color={color} /></div>
                )}
                <div className="card__base">
                  <span className="card__role" style={{ color }}>{p.role}</span>
                  <span className="card__name">{p.name}</span>
                </div>
                <div className="card__flip">
                  <div className="flip__name">{p.name}</div>
                  <div className="flip__row"><span>Role</span><b><span className="flip__dot" style={{ background: color }} />{p.detail}</b></div>
                  <div className="flip__row"><span>Age</span><b>{p.age} yrs</b></div>
                  <div className="flip__row"><span>Shirt No.</span><b>#{p.num}</b></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
