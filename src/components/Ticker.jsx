export default function Ticker() {
  const facts = ['1992 WORLD CUP CHAMPIONS', '2009 T20 WORLD CUP CHAMPIONS', '2017 CHAMPIONS TROPHY WINNERS', 'NATIONAL STADIUM, KARACHI — CAP. 34,228', 'GADDAFI STADIUM, LAHORE', '16 PLAYERS IN CURRENT SETUP', 'NCA LAHORE — EST. 2001']
  return (
    <div className="ticker">
      <div className="ticker__track">
        {[...facts, ...facts].map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  )
}
