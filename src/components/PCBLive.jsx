export default function PCBLive() {
  return (
    <section className="pcblive" id="pcb-live">
      <div className="container">
        <div className="pcblive__layout" data-reveal>
          <div className="pcblive__info">
            <div className="section-label"><span>06</span> PCB Live</div>
            <h2 className="section-title">Watch<br />Live Cricket</h2>
            <p className="section-desc">Stream every Pakistan match live. Full match replays, highlights, analysis, behind the scenes and interviews.</p>
            <div className="pcblive__features">
              <div className="pcblive__feature">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                <span>Live Streaming</span>
              </div>
              <div className="pcblive__feature">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
                <span>Match Highlights</span>
              </div>
              <div className="pcblive__feature">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>Full Replays</span>
              </div>
            </div>
            <a href="#" className="btn btn--green">
              <span>Start Watching</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>
          <div className="pcblive__visual">
            <div className="pcblive__screen">
              <div className="pcblive__screen-bar"><span className="pcblive__live-dot-lg" /> LIVE</div>
              <img src="https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=800&q=80" alt="" />
              <div className="pcblive__screen-overlay">
                <div className="pcblive__score">
                  <div><span>PAK</span> 187/4</div>
                  <div><span>AUS</span> 142/10</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
