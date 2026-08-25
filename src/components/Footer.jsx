export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__cta reveal">
            <p className="eyebrow" style={{ marginBottom: 18 }}>Get involved</p>
            <h2 className="footer__title">Follow the next<br />chapter, live.</h2>
          </div>
          <div className="footer__links">
            <div className="footer__col">
              <h5>Team</h5>
              <a href="#squad">Squad</a>
              <a href="#fixtures">Fixtures</a>
              <a href="#legacy">Legacy</a>
            </div>
            <div className="footer__col">
              <h5>Board</h5>
              <a href="#">Domestic cricket</a>
              <a href="#">National Academy</a>
              <a href="#">Governance</a>
            </div>
            <div className="footer__col">
              <h5>Connect</h5>
              <a href="#">Broadcast</a>
              <a href="#">Membership</a>
              <a href="#">Press</a>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <span>Pakistan Cricket Board</span>
          <span>Lahore · Karachi · Rawalpindi</span>
        </div>
      </div>
    </footer>
  )
}
