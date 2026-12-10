import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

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
