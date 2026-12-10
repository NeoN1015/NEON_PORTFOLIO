import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }
// The OS "reduce motion" switch (Android battery saver flips it on) only stills ambient motion: the orb's drift,
// the pond duck and smooth scrolling. Scroll-driven scenes follow the reader's own scroll, so they always run.
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches
export const calm = false
// Touch devices only (phones, tablets): cheaper rendering and the tall notes plane.
// A narrow desktop window keeps the full desktop design.
export const lite = matchMedia('(pointer: coarse)').matches

// Split text into spans for per-letter or per-word animation, keeping it readable to screen readers
export const Chars = ({ text }) => (
  <span aria-label={text} role="text">
    {text.split(' ').map((word, w) => (
      <span key={w} aria-hidden="true">
        {w > 0 && ' '}
        <span className="wd">{[...word].map((c, i) => <span key={i} className="ch">{c}</span>)}</span>
      </span>
    ))}
  </span>
)

// Programmatic scrolling; App swaps in Lenis so jumps stay smooth and in sync
export const scroller = { to: (y) => window.scrollTo(0, y) }

// The intro drives the nucleus itself: hidden while the name focuses, grown when ENGINEER is highlighted
export const stage = { intro: 0, introOn: !calm }
