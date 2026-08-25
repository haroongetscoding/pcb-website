const partners = ['Pepsi', 'Park View City', 'TCL', 'TransGroup', 'Gatorade', 'ARY', 'PTCL', 'QMobile']

export default function Partners() {
  return (
    <section className="partners" data-reveal>
      <div className="container">
        <div className="section-label" style={{ textAlign: 'center', marginBottom: '40px' }}><span>08</span> Our Partners</div>
        <div className="partners__track">
          {partners.map((p) => (
            <div key={p} className="partners__item">{p}</div>
          ))}
        </div>
      </div>
    </section>
  )
}
