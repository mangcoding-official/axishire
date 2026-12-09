import { useRef } from 'react'
import Button from '../components/Button'
import { gsap, SplitText, useGSAP, reduceMotion } from '../gsap'

const branches = [
  ['Perth', 'WA'],
  ['Bunbury', 'WA'],
  ['Newman', 'Pilbara, WA'],
]

export default function About() {
  const statement = useRef(null)

  // Scroll-linked highlight: the muted words fill to full navy, word by word,
  // as the statement moves up through the viewport (scrubbed, reversible).
  useGSAP(
    () => {
      if (reduceMotion()) return
      const split = SplitText.create(statement.current.querySelector('.muted'), { type: 'words' })
      gsap.fromTo(
        split.words,
        { color: 'rgb(29 27 57 / 0.38)' },
        {
          color: 'rgb(29 27 57 / 1)',
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: {
            trigger: statement.current,
            start: 'top 75%',
            end: 'bottom 55%',
            scrub: 0.6,
          },
        },
      )
    },
    { scope: statement },
  )

  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="about__statement" ref={statement}>
          A leading Australian equipment hire company,{' '}
          <span className="muted">
            delivering fully customised fleet solutions for mining, civil and construction projects, so the right machine
            is on site, every time.
          </span>
        </h2>
      </div>

      <div className="container about__media" data-group>
        <svg className="about__accent" viewBox="0 0 573 180" aria-hidden="true">
          <path d="M133 0H573L440 180H0Z" />
        </svg>
        <figure className="about__photo" data-reveal="up" data-y="30">
          <img src="/images/about.jpg" alt="Prime mover and low loader carrying an excavator" loading="lazy" />
          <figcaption className="tag">Prime mover + low loader · Ready for hire</figcaption>
        </figure>

        <div className="about__copy">
          <p data-reveal="up">
            Our range covers light vehicles, heavy rigid and articulated trucks, prime movers, civil equipment, earthmoving
            machinery and buses of all specifications.
          </p>
          <p data-reveal="up" data-at="0.07">
            With decades of experience in equipment hire, our team helps you choose the right hire solution for your
            project, and keeps it running.
          </p>
          <div className="branches">
            <span className="label" data-reveal="up" data-at="0.13">
              Branches
            </span>
            <ul>
              {branches.map(([city, region], i) => (
                <li key={city}>
                  <span className="branches__city" data-reveal="up" data-at={0.17 + i * 0.08}>
                    {city}
                  </span>
                  <span className="label" data-reveal="up" data-at={0.17 + i * 0.08}>
                    {region}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal="up" data-y="30" data-at="0.45">
            <Button tone="navy">Learn more about us</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
