const pillars = [
  { num: '01 — SCOUT', title: 'Domestic circuit', desc: 'Quaid-e-Azam Trophy, the National T20 Cup and club cricket across every province, watched over an entire season.' },
  { num: '02 — SHARPEN', title: 'NCA, Lahore', desc: 'Biomechanics, fitness benchmarks and match simulation at the National Cricket Academy before a debut cap is earned.' },
  { num: '03 — SELECT', title: 'Squad calls', desc: 'Format-specific squads built around conditions, opposition and a three-series horizon — not just the next toss.' },
  { num: '04 — DELIVER', title: 'Matchday', desc: 'Eleven players, one shirt colour, a home crowd of two-hundred-forty million behind every ball bowled.' },
]

export default function Pillars() {
  return (
    <section className="pillars-section">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <p className="eyebrow">How we build a green shirt</p>
            <h2 className="section-title">Made on<br />home pitches.</h2>
          </div>
          <p className="section-copy">Every squad is built the same way — find raw pace and spin in the domestic circuit, harden it in the National Academy, and back it under lights.</p>
        </div>
        <div className="pillars reveal">
          {pillars.map((p, i) => (
            <div key={i} className="pillar">
              <span className="pillar__num">{p.num}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
