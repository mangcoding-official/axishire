import { gsap, ScrollTrigger, SplitText, useGSAP, reduceMotion } from './gsap'

/*
 * Declarative entrance animations, matching the Figma Motion timeline.
 *
 *   <section data-group>                     one trigger (plays when it scrolls in)
 *   <section data-group="load">              plays on page load instead
 *     <h2 data-reveal="lines" data-at="0.1"> masked line-by-line reveal
 *     <p  data-reveal="up" data-y="24">      fade + rise
 *     <img data-reveal="fade" data-scale="1.06">
 *
 * data-at      start offset (s) inside the group's timeline
 * data-y       rise distance in px (default 24)
 * data-stagger stagger between lines/children (s)
 * data-each    animate the element's children one by one instead of the element
 */
export function useReveal(scope) {
  useGSAP(
    (context, contextSafe) => {
      if (reduceMotion()) return
      const root = scope.current
      const splits = []
      let cancelled = false

      // Wait for Geist so lines are split where the browser really wraps them.
      const build = contextSafe(() => {
        if (cancelled) return
        root.querySelectorAll('[data-group]').forEach((group) => {
          const items = [...group.querySelectorAll('[data-reveal]')].filter(
            (el) => el.closest('[data-group]') === group,
          )
          if (group.hasAttribute('data-reveal')) items.unshift(group)

          const onLoad = group.dataset.group === 'load'
          const tl = gsap.timeline({
            paused: true,
            defaults: { ease: 'axis' },
          })

          items.forEach((el) => {
            const at = parseFloat(el.dataset.at || 0)
            const y = parseFloat(el.dataset.y || 24)
            const stagger = parseFloat(el.dataset.stagger || 0)
            const type = el.dataset.reveal

            if (type === 'lines') {
              const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'line' })
              splits.push(split)
              gsap.set(el, { visibility: 'visible' })
              tl.from(
                split.lines,
                {
                  yPercent: 118,
                  duration: 0.85,
                  stagger: stagger || 0.06,
                  // Let text reflow naturally on resize once it has landed.
                  onComplete: () => split.revert(),
                },
                at,
              )
            } else if (type === 'fade') {
              tl.fromTo(
                el,
                { autoAlpha: 0, scale: parseFloat(el.dataset.scale || 1) },
                { autoAlpha: 1, duration: 0.8, ease: 'axis' },
                at,
              ).to(el, { scale: 1, duration: parseFloat(el.dataset.dur || 1.2) }, at)
            } else {
              const targets = el.hasAttribute('data-each') ? el.children : el
              if (targets !== el) gsap.set(el, { autoAlpha: 1 })
              tl.fromTo(
                targets,
                { autoAlpha: 0, y },
                { autoAlpha: 1, y: 0, duration: parseFloat(el.dataset.dur || 0.7), stagger },
                at,
              )
            }
          })

          if (onLoad) tl.play()
          else
            ScrollTrigger.create({
              trigger: group,
              start: group.dataset.start || 'top 78%',
              once: true,
              onEnter: () => tl.play(),
            })
        })
        ScrollTrigger.refresh()
      })
      document.fonts.ready.then(build)

      return () => {
        cancelled = true
        splits.forEach((s) => s.revert())
      }
    },
    { scope },
  )
}
