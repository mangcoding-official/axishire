import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { gsap, useGSAP, reduceMotion } from '../gsap'
import Button from './Button'

/*
 * Full-screen mobile menu (≤1024px, where the desktop links are hidden).
 * Rendered into <body> through a portal: the navbar is transformed by its
 * GSAP intro, and a transformed ancestor would break position: fixed.
 */
export default function MobileMenu({ links }) {
  const [open, setOpen] = useState(false)
  const panel = useRef(null)
  const toggle = useRef(null)
  const tl = useRef(null)

  // One timeline, played forward to open and reversed (faster) to close.
  useGSAP(
    () => {
      const el = panel.current
      tl.current = gsap
        .timeline({
          paused: true,
          defaults: { ease: 'axis' },
          onReverseComplete: () => gsap.set(el, { visibility: 'hidden' }),
        })
        .set(el, { visibility: 'visible' })
        .fromTo(el, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'axisInOut' })
        .from(el.querySelectorAll('.mmenu__link-inner'), { yPercent: 110, duration: 0.85, stagger: 0.06 }, 0.3)
        .from(el.querySelectorAll('.mmenu__num, .mmenu__rule'), { autoAlpha: 0, duration: 0.6, stagger: 0.06 }, 0.4)
        // fromTo, not from: the button has a CSS transform transition, so reading its
        // "current" position mid-transition would freeze it 24px low.
        .fromTo(
          el.querySelectorAll('.mmenu__foot > *'),
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 },
          0.55,
        )
        .from(el.querySelector('.mmenu__band'), { xPercent: 30, autoAlpha: 0, duration: 1 }, 0.35)
    },
    { scope: panel },
  )

  useEffect(() => {
    const t = tl.current
    if (!t) return
    if (reduceMotion()) {
      t.progress(open ? 1 : 0).pause()
      if (!open) gsap.set(panel.current, { visibility: 'hidden' })
    } else if (open) t.timeScale(1).play()
    else t.timeScale(1.8).reverse()

    document.documentElement.style.overflow = open ? 'hidden' : ''
    // Focus the first link once GSAP has made the panel visible (next frames).
    const focusCall = open
      ? gsap.delayedCall(0.05, () => panel.current.querySelector('.mmenu__link')?.focus({ preventScroll: true }))
      : null

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    // Close if the window grows back to the desktop layout.
    const mq = window.matchMedia('(min-width: 1025px)')
    const onMq = (e) => e.matches && setOpen(false)
    if (open) {
      window.addEventListener('keydown', onKey)
      mq.addEventListener('change', onMq)
    }
    return () => {
      focusCall?.kill()
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  return (
    <>
      <button
        ref={toggle}
        className={`burger ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
      >
        <span />
        <span />
      </button>

      {createPortal(
        <div
          ref={panel}
          id="mobile-menu"
          className="mmenu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          aria-hidden={!open}
        >
          <svg className="mmenu__band" viewBox="0 0 884.8 900" aria-hidden="true">
            <path d="M664.8 0 0 900h220L884.8 0z" />
          </svg>

          <div className="mmenu__top">
            <a href="#" className="nav__logo" onClick={() => setOpen(false)} aria-label="Axis Hire home" tabIndex={open ? 0 : -1}>
              <img src="/images/logo.png" alt="Axis Hire" width="97" height="60" />
            </a>
            <button
              className="burger is-open"
              onClick={() => {
                setOpen(false)
                toggle.current?.focus()
              }}
              aria-label="Close menu"
              tabIndex={open ? 0 : -1}
            >
              <span />
              <span />
            </button>
          </div>

          <nav className="mmenu__nav" aria-label="Mobile">
            <ul>
              {links.map(([label, href], i) => (
                <li key={label}>
                  <span className="mmenu__rule" />
                  <a href={href} className="mmenu__link" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                    <span className="mmenu__num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="mmenu__mask">
                      <span className="mmenu__link-inner">{label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mmenu__foot">
            <Button href="#contact" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              Get a Quote
            </Button>
            <dl className="mmenu__contact">
              <div>
                <dt className="label">Call</dt>
                <dd>
                  <a href="tel:+61897918300" tabIndex={open ? 0 : -1}>(08) 9791 8300</a>
                </dd>
              </div>
              <div>
                <dt className="label">Email</dt>
                <dd>
                  <a href="mailto:info@axishire.com.au" tabIndex={open ? 0 : -1}>info@axishire.com.au</a>
                </dd>
              </div>
              <div>
                <dt className="label">Branches</dt>
                <dd>Perth · Bunbury · Newman</dd>
              </div>
            </dl>
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}
