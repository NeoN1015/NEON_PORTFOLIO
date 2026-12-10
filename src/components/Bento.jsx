import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger, calm } from '../motion.jsx'

// A tile on the 12-column board. c/r = column/row (0-based), w/h = span. The corner code shows them.
export function Tile({ c, r, w, h, tone = 'grey', code, className = '', children, ...rest }) {
  // Wide: exact placement on 12 columns. Mid widths: 6 columns, auto-flowed (see .board in CSS).
  const m = w >= 6 ? 6 : w >= 3 ? 3 : 2
  const style = {
    '--col': c == null ? `span ${w}` : `${c + 1} / span ${w}`,
    '--row': c == null ? `span ${h}` : `${r + 1} / span ${h}`,
    '--mcol': `span ${m}`,
    '--mrow': `span ${h}`,
  }
  return (
    <div className={`tile ${tone} ${className}`} style={style} {...rest}>
      {code !== false && <span className="code">{code ?? `${c}·${r} — ${w} × ${h}`}</span>}
      {children}
    </div>
  )
}

// A board whose tiles "assemble" in a scattered order. With pin, on screens where the board fits,
// it holds in place while scrolling flies the tiles in one by one (scrubbed to the scroll).
export function Board({ className = '', children, label, pin = false }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (calm) return
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add({ big: '(min-width: 1101px) and (min-height: 640px)', small: '(max-width: 1100px), (max-height: 639px)' }, (c) => {
        const tiles = gsap.utils.toArray('.tile', ref.current)
        if (pin && c.conditions.big) {
          // Tiles start flying in as the board scrolls up, and finish while it is pinned
          const held = ScrollTrigger.create({ trigger: ref.current, start: 'center center', end: '+=110%', pin: true })
          gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top bottom', end: () => held.end - innerHeight * 0.2, scrub: 0.6 } })
            .from(tiles, {
              clipPath: 'inset(50% 50% 50% 50%)', opacity: 0, ease: 'power3.out', duration: 1,
              x: () => gsap.utils.random(-160, 160), y: () => gsap.utils.random(-120, 120), rotate: () => gsap.utils.random(-8, 8),
              stagger: { each: 0.18, from: 'random' },
            })
        } else {
          gsap.from(tiles, {
            clipPath: 'inset(50% 50% 50% 50%)', opacity: 0, duration: 0.9, ease: 'expo.out',
            stagger: { each: 0.06, from: 'random' },
            scrollTrigger: { trigger: ref.current, start: 'top 78%' },
          })
        }
      })
    }, ref)
    return () => ctx.revert()
  }, [pin])
  return <div ref={ref} className={'board ' + className} aria-label={label}>{children}</div>
}
