const trophies = [
  { year: '1992', title: 'World Cup' },
  { year: '2009', title: 'T20 World Cup' },
  { year: '2017', title: 'Champions Trophy' },
  { year: '2025', title: 'Champions Trophy Hosts' },
]

export default function Trophies() {
  return (
    <section className="trophies-section" id="legacy">
      <div className="wrap">
        <div className="section-head reveal"><p className="eyebrow" style={{ margin: 0 }}>Legacy</p></div>
      </div>
      <div className="trophies reveal">
        {trophies.map((t, i) => (
          <div key={i} className="trophy">
            <div className="trophy__year">{t.year}</div>
            <div className="trophy__title">{t.title}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
