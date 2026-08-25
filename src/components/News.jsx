const news = [
  { img: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=400&q=80', date: '20 Aug 2026', tag: 'National Team', title: 'Pakistan names squad for Australia T20I series', desc: 'Babar Azam and Shaheen Afridi return to the squad.' },
  { img: 'https://images.unsplash.com/photo-1589801258579-18e091f4cf28?w=400&q=80', date: '18 Aug 2026', tag: 'PSL', title: 'PSL Season 10 draft date officially announced', desc: 'The biggest PSL season yet kicks off in February.' },
  { img: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&q=80', date: '15 Aug 2026', tag: 'Domestic', title: 'PCB announces new domestic structure for 2026-27', desc: 'Major reforms to revitalize domestic cricket.' },
  { img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=400&q=80', date: '12 Aug 2026', tag: 'Infrastructure', title: 'Stadium upgrades transform Pakistan cricketing landscape', desc: 'Major renovation projects at all three venues.' },
]

export default function News() {
  return (
    <section className="news" id="news">
      <div className="container">
        <div className="section-header" data-reveal>
          <div className="section-label"><span>03</span> Latest News</div>
          <h2 className="section-title">News &<br />Updates</h2>
        </div>
        <div className="news__grid">
          <a href="#" className="news__hero" data-reveal>
            <img src={news[0].img} alt="" />
            <div className="news__hero-overlay">
              <span className="news__tag">{news[0].tag}</span>
              <h3>{news[0].title}</h3>
              <p>{news[0].desc}</p>
              <span className="news__link">Read Story →</span>
            </div>
          </a>
          <div className="news__list">
            {news.slice(1).map((n, i) => (
              <a key={i} href="#" className="news__card" data-reveal>
                <img src={n.img} alt="" />
                <div>
                  <div className="news__card-meta"><span className="news__tag">{n.tag}</span> • {n.date}</div>
                  <h4>{n.title}</h4>
                  <span className="news__link">Read →</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
