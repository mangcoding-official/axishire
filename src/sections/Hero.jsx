import Button from '../components/Button'
import { ArrowRight } from '../components/Icons'
import MobileMenu from '../components/MobileMenu'

const links = [
  ['Equipment Hire', '#services'],
  ['Maintenance', '#services'],
  ['Transport', '#services'],
  ['About', '#about'],
  ['Fleet Available', '#fleet'],
]
const chips = ['Light Vehicles', 'Heavy Trucks', 'Earthmoving', 'Buses']

// Timings mirror the Figma Motion intro (t=0 is when the hero image starts to fade in).
export default function Hero() {
  return (
    <header className="hero" data-group="load">
      <div className="hero__card">
        <img className="hero__image" src="/images/hero.jpg" alt="" data-reveal="fade" data-scale="1.03" data-dur="1" />
        <div className="hero__overlay" />

        <div className="utility" data-reveal="up" data-y="-24" data-at="0.4">
          <div className="utility__group">
            <a href="mailto:info@axishire.com.au">info@axishire.com.au</a>
            <a href="tel:+61897918300">(08) 9791 8300</a>
          </div>
          <div className="utility__group">
            <span>Perth&nbsp; · &nbsp;Bunbury&nbsp; · &nbsp;Newman</span>
            <a href="#">Careers</a>
            <a href="#contact">Contact</a>
          </div>
        </div>

        <nav className="nav" data-reveal="up" data-y="-24" data-at="0.45">
          <a href="#" className="nav__logo" aria-label="Axis Hire home">
            <img src="/images/logo.png" alt="Axis Hire" width="97" height="60" />
          </a>
          <ul className="nav__links">
            {links.map(([label, href]) => (
              <li key={label}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
          <div className="nav__actions">
            <Button href="#contact" className="nav__quote">
              Get a Quote
            </Button>
            <MobileMenu links={links} />
          </div>
        </nav>

        <div className="hero__content">
          <div className="hero__headline">
            <h1 data-reveal="lines" data-at="0.55" data-stagger="0.12">
              Mine-spec equipment <br className="br-desktop" />
              hire, delivered to site.
            </h1>
            <ul className="chips" data-reveal="up" data-each data-y="30" data-at="0.8" data-stagger="0.1">
              {chips.map((c) => (
                <li key={c} className="chip">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero__intro">
            <p data-reveal="up" data-y="40" data-at="1" data-dur="0.8">
              Short or long-term hire for mining, civil and construction projects across WA, delivered to your site from
              Perth, Bunbury and Newman.
            </p>
            <a href="#contact" className="btn btn--yellow btn--arrow" data-reveal="up" data-y="30" data-at="1.25">
              <span>Tell us what you need</span>
              <ArrowRight />
            </a>
          </div>
        </div>
      </div>
      <svg className="hero__strip" viewBox="0 0 1258 28" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H1258L1239.4 28H0Z" />
      </svg>
    </header>
  )
}
