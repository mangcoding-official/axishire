import { useRef } from 'react'
import { gsap, useGSAP } from '../gsap'
import { ArrowUpRight } from '../components/Icons'

const services = [
  {
    title: 'Equipment Hire',
    body: 'Short and long-term hire of light vehicles, trucks, prime movers, civil and earthmoving equipment and buses.',
    tags: ['Civil & Earthmoving', 'Heavy Trucks', 'Light Trucks', 'Light Vehicles', 'Buses'],
  },
  {
    title: 'Maintenance Services',
    body: 'Experienced technicians keeping equipment serviced, compliant and ready to work on site.',
    tags: ['Servicing', 'Repairs', 'Compliance'],
  },
  {
    title: 'Transport Services',
    body: 'Delivery and pick-up of equipment to site, so your project starts on schedule.',
    tags: ['Delivery', 'Pick-up', 'Relocation'],
  },
]

export default function Services() {
  const list = useRef(null)

  // Hover: a sand-coloured band glides between rows (Figma "Row highlight").
  const { contextSafe } = useGSAP({ scope: list })
  const onEnter = contextSafe((e) => {
    const row = e.currentTarget
    const hl = list.current.querySelector('.services__highlight')
    const visible = gsap.getProperty(hl, 'opacity') > 0.01
    gsap.to(hl, {
      y: row.offsetTop,
      height: row.offsetHeight,
      autoAlpha: 1,
      duration: visible ? 0.3 : 0,
      ease: 'power2.out',
      overwrite: 'auto',
    })
    if (!visible) gsap.fromTo(hl, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'power2.out' })
  })
  const onLeave = contextSafe(() => {
    gsap.to(list.current.querySelector('.services__highlight'), { autoAlpha: 0, duration: 0.3, ease: 'power2.out' })
  })

  return (
    <section className="services" id="services">
      <svg className="services__band" viewBox="0 0 1072.5 1100" aria-hidden="true">
        <path d="M812.5 0 0 1100h260L1072.5 0z" />
      </svg>
      <div className="container services__inner">
        <div className="services__intro" data-group>
          <h2 className="h-lg" data-reveal="lines" data-stagger="0.03">
            More than hire.
            <br />
            We keep your
            <br />
            fleet working.
          </h2>
          <p data-reveal="up" data-at="0.08">
            One partner for supply, servicing and logistics. Fewer handovers, less downtime on site.
          </p>
        </div>

        <ul className="services__list" ref={list} onMouseLeave={onLeave}>
          <li className="services__highlight" aria-hidden="true" />
          {services.map((s, i) => (
            <li key={s.title} className={`service ${i === 0 ? 'is-featured' : ''}`} onMouseEnter={onEnter} data-group data-start="top 85%">
              <span className="service__num" data-reveal="up">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="service__content">
                <h3 className="service__title" data-reveal="lines">
                  {s.title}
                </h3>
                <p data-reveal="up" data-at="0.03">
                  {s.body}
                </p>
                <ul className="pills" data-reveal="up" data-each data-y="16" data-at="0.05" data-stagger="0">
                  {s.tags.map((t) => (
                    <li key={t} className="pill">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <a href="#" className="service__icon" aria-label={s.title} data-reveal="up" data-y="30">
                <span className="service__icon-fill" />
                <ArrowUpRight size={20} width={2} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
