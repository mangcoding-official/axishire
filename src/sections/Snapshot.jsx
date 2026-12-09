const stats = [
  ['2007', 'Founded'],
  ['4', 'Locations'],
  ['550+', 'Machines in stock'],
]

export default function Snapshot() {
  return (
    <section className="snapshot" data-group data-start="top 85%">
      {[200, -20, -270].map((x) => (
        <svg key={x} className="band" style={{ right: x }} viewBox="0 0 480 420" aria-hidden="true">
          <path d="M310.2 0 0 420h170L480.2 0z" />
        </svg>
      ))}
      <div className="container snapshot__inner">
        <h2 className="snapshot__title" data-reveal="lines" data-stagger="0.0001">
          Keeping Australian projects moving since 2007.
        </h2>
        {stats.map(([value, label]) => (
          <div className="stat" key={label}>
            <span className="stat__value" data-reveal="up">
              {value}
            </span>
            <span className="label" data-reveal="up">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
