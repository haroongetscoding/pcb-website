const teams = [
  { name: 'Pakistan Men', coach: 'Mike Hesson', format: 'All Formats', img: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=400&q=80' },
  { name: 'Pakistan Women', coach: 'TBD', format: 'All Formats', img: 'https://images.unsplash.com/photo-1589801258579-18e091f4cf28?w=400&q=80' },
  { name: 'Pakistan Shaheens', coach: 'Shahid Anwar', format: 'A Team', img: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&q=80' },
  { name: 'Pakistan U19', coach: 'Ali Zaryab', format: 'Youth', img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=400&q=80' },
]

export default function Teams() {
  return (
    <section className="teams" id="teams">
      <div className="container">
        <div className="section-header" data-reveal>
          <div className="section-label"><span>04</span> Our Teams</div>
          <h2 className="section-title">Pakistan<br />Cricket Teams</h2>
        </div>
        <div className="teams__grid">
          {teams.map((t, i) => (
            <a key={i} href="#" className="team-card" data-reveal>
              <img src={t.img} alt="" />
              <div className="team-card__overlay">
                <span className="team-card__format">{t.format}</span>
                <h3>{t.name}</h3>
                <p>Coach: {t.coach}</p>
                <span className="team-card__arrow">View Squad →</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
