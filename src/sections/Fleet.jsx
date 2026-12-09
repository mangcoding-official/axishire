import { useMemo, useRef, useState } from 'react'
import Button from '../components/Button'
import { ArrowUpRight, Chevron } from '../components/Icons'

const tabs = ['All equipment', 'Civil, Mining & Earthmoving', 'Heavy Trucks', 'Light Trucks', 'Light Vehicles', 'Buses']

const fleet = [
  {
    name: 'Water Truck',
    body: '14–20,000 L rigid trucks or 30,000 L tanker trailers, all with batter spray, dribble bar and remote cannon.',
    spec: 'Up to 30,000 L',
    img: '/images/fleet-water-truck.jpg',
    tags: ['Heavy Trucks', 'Civil, Mining & Earthmoving'],
  },
  {
    name: 'Service Truck',
    body: 'From 2,500 L 4×4 fully fitted service trucks to 14,000 L bulk fuel and 6×4 full mine-spec units.',
    spec: '2,500–14,000 L',
    img: '/images/fleet-service-truck.jpg',
    tags: ['Heavy Trucks', 'Light Trucks'],
  },
  {
    name: 'Fuel Truck',
    body: 'Your mobile 6×4 service station. 14,000 L with fast fill and LV outlets, plus smaller custom units.',
    spec: '14,000 L · 6×4',
    img: '/images/fleet-fuel-truck.jpg',
    tags: ['Heavy Trucks'],
  },
  {
    name: 'Off Road Bus',
    body: 'Safe, reliable and comfortable crew transfer for hard-to-reach or wet construction sites.',
    spec: 'Crew transfer',
    img: '/images/fleet-off-road-bus.jpg',
    tags: ['Buses', 'Light Vehicles'],
  },
]

export default function Fleet() {
  const [active, setActive] = useState(tabs[0])
  const track = useRef(null)
  const cards = useMemo(
    () => (active === tabs[0] ? fleet : fleet.filter((f) => f.tags.includes(active))),
    [active],
  )

  const slide = (dir) => {
    const el = track.current
    const card = el.querySelector('.fleet-card')
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: 'smooth' })
  }

  return (
    <section className="fleet" id="fleet" data-group data-start="top 70%">
      <div className="container">
        <div className="fleet__header">
          <h2 className="h-xl" data-reveal="lines" data-at="0.01" data-stagger="0.02">
            A fleet built for
            <br />
            Australian conditions.
          </h2>
          <div className="fleet__aside">
            <p data-reveal="up">
              550+ machines in stock. Every unit is built to Australian Standards and full mine-site specification.
            </p>
            <div className="fleet__actions" data-reveal="up" data-each data-y="30" data-at="0.04">
              <Button>View all equipment</Button>
              <button className="circle-btn" onClick={() => slide(-1)} aria-label="Previous">
                <Chevron dir="left" />
              </button>
              <button className="circle-btn" onClick={() => slide(1)} aria-label="Next">
                <Chevron />
              </button>
            </div>
          </div>
        </div>

        <div className="tabs" role="tablist" data-reveal="up" data-each data-y="16" data-at="0.07">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={active === t}
              className={`tab ${active === t ? 'is-active' : ''}`}
              onClick={() => setActive(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="fleet__track" ref={track} data-reveal="up" data-each data-y="60" data-at="0.1" data-dur="0.85">
        {cards.map((f) => (
          <article className="fleet-card" key={f.name}>
            <img src={f.img} alt={f.name} loading="lazy" />
            <div className="fleet-card__overlay" />
            <div className="fleet-card__body">
              <h3>{f.name}</h3>
              <p>{f.body}</p>
              <div className="fleet-card__footer">
                <span className="label label--yellow">{f.spec}</span>
                <a href="#contact" className="enquire">
                  Enquire
                  <span className="icon-circle icon-circle--yellow">
                    <ArrowUpRight />
                  </span>
                </a>
              </div>
            </div>
            <span className="fleet-card__bar" />
          </article>
        ))}
      </div>
    </section>
  )
}
