const columns = [
  ['Equipment', ['Civil, Mining & Earthmoving', 'Heavy Trucks', 'Light Trucks', 'Light Vehicles', 'Buses']],
  ['Company', ['About', 'Attributes', 'Values', 'Community', 'Sustainability', 'Safety', 'Careers']],
  ['Information', ['FAQ', 'Equipment Manual', 'Capability Statement', 'Current Equipment']],
  ['Contact', ['info@axishire.com.au', '(08) 9791 8300', 'Facebook', 'YouTube', 'LinkedIn', 'Instagram']],
]

const hrefFor = (l) =>
  l.includes('@') ? `mailto:${l}` : l.startsWith('(08)') ? 'tel:+61897918300' : '#'

export default function Footer() {
  return (
    <footer className="footer" data-group data-start="top 85%">
      <svg className="footer__x" viewBox="0 0 544 600" aria-hidden="true">
        <path className="x-yellow" d="M443.4 0 0 600.3h101L543.6 0z" />
        <path className="x-white" d="M455.6 513.6H350.1L64 121h105.5z" />
      </svg>

      <div className="container footer__top">
        <div className="footer__brand">
          <img src="/images/logo.png" alt="Axis Hire" width="113" height="70" data-reveal="up" data-y="30" />
          <p data-reveal="up" data-at="0.06">
            Stay updated with the latest Axis Hire fleet.
          </p>
          <form className="newsletter" onSubmit={(e) => e.preventDefault()} data-reveal="up" data-y="30" data-at="0.1">
            <input type="email" placeholder="Your email address" aria-label="Your email address" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>

        <div className="footer__cols">
          {columns.map(([title, links]) => (
            <ul key={title} data-reveal="up" data-each data-stagger="0.025">
              <li className="label label--yellow">{title}</li>
              {links.map((l) => (
                <li key={l}>
                  <a href={hrefFor(l)}>{l}</a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="footer__bottom" data-reveal="up" data-each data-at="0.3" data-stagger="0">
          <span>© 2026 Axis Hire. All rights reserved.</span>
          <span>MD25437</span>
          <span>
            <a href="#">Privacy Policy</a>&nbsp;&nbsp; · &nbsp;&nbsp;<a href="#">Terms &amp; Conditions</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
