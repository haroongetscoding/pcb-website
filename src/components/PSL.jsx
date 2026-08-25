const franchises = [
  { name: 'Islamabad United', color: '#E31E24', titles: 3 },
  { name: 'Karachi Kings', color: '#004B8D', titles: 1 },
  { name: 'Lahore Qalandars', color: '#9FD04B', titles: 2 },
  { name: 'Multan Sultans', color: '#5C2D91', titles: 1 },
  { name: 'Peshawar Zalmi', color: '#F5C518', titles: 1 },
  { name: 'Quetta Gladiators', color: '#7B2D8E', titles: 1 },
]

export default function PSL() {
  return (
    <section className="psl" id="psl">
      <div className="container">
        <div className="section-header" data-reveal>
          <div className="section-label"><span>05</span> Pakistan Super League</div>
          <h2 className="section-title psl__title">PSL<br /><span className="psl__season">Season 10</span></h2>
          <p className="section-desc">The biggest T20 league in Pakistan. Six franchises, one champion.</p>
        </div>
        <div className="psl__grid">
          {franchises.map((f, i) => (
            <div key={i} className="psl__card" data-reveal style={{ '--accent': f.color }}>
              <div className="psl__card-bar" />
              <h3>{f.name}</h3>
              <span className="psl__card-titles">{f.titles} Title{f.titles !== 1 ? 's' : ''}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
