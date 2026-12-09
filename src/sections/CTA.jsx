import Button from '../components/Button'

const contacts = [
  ['Call', '(08) 9791 8300', 'tel:+61897918300'],
  ['Email', 'info@axishire.com.au', 'mailto:info@axishire.com.au'],
  ['Branches', 'Perth · Bunbury · Newman'],
]

export default function CTA() {
  return (
    <section className="cta" id="contact">
      <div className="cta__card" data-group data-start="top 75%">
        <img className="cta__image" src="/images/hero.jpg" alt="" loading="lazy" data-reveal="fade" data-scale="1.06" data-dur="1.28" />
        <div className="cta__overlay" />
        <svg className="cta__band" viewBox="0 0 884.8 900" aria-hidden="true">
          <path d="M664.8 0 0 900h220L884.8 0z" />
        </svg>

        <h2 className="cta__title h-xl" data-reveal="lines" data-at="0.3" data-stagger="0.06">
          Got a project coming up?
          <br />
          Let’s put the right
          <br />
          fleet on site.
        </h2>

        <div className="cta__actions" data-reveal="up" data-each data-y="30" data-at="0.52">
          <Button>Request a quote</Button>
          <Button tone="ghost" icon={false}>
            Current equipment available
          </Button>
        </div>

        <dl className="contact-card" data-reveal="up" data-y="30" data-at="0.45">
          {contacts.map(([k, v, href]) => (
            <div key={k}>
              <dt className="label">{k}</dt>
              <dd>{href ? <a href={href}>{v}</a> : v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
