const fixtures = [
  { date: '03 SEP', opp: 'vs Australia', format: 'T20I', venue: 'National Stadium, Karachi', tag: 'HOME' },
  { date: '09 SEP', opp: 'vs Australia', format: 'ODI', venue: 'Gaddafi Stadium, Lahore', tag: 'HOME' },
  { date: '24 SEP', opp: 'Asian Games', format: 'T20', venue: 'Hangzhou, China', tag: 'AWAY' },
  { date: '12 OCT', opp: 'vs England', format: 'Test', venue: 'Multan Cricket Stadium', tag: 'HOME' },
  { date: '02 NOV', opp: 'vs New Zealand', format: 'ODI', venue: 'Rawalpindi Cricket Stadium', tag: 'HOME' },
]

export default function Fixtures() {
  return (
    <section className="fixtures-section" id="fixtures">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow">Season ahead</p>
            <h2 className="section-title">Upcoming<br />fixtures.</h2>
          </div>
          <p className="section-copy">Home and away across three formats — the calendar that decides who's in the room for the next World Cup cycle.</p>
        </div>
        <div className="fixtures-list reveal">
          {fixtures.map((f, i) => (
            <div key={i} className="fixture">
              <div className="fixture__date">{f.date}</div>
              <div className="fixture__match">
                <h4>{f.opp}</h4>
                <span className="fixture__venue">{f.format} · {f.venue}</span>
              </div>
              <div className={`fixture__tag ${f.tag === 'LIVE' ? 'fixture__tag--live' : ''}`}>{f.tag}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
