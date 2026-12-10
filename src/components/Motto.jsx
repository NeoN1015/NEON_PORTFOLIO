import { useLayoutEffect, useRef } from 'react'
import { gsap, calm } from '../motion.jsx'
import { motto } from '../content.js'
import { NucleusMark } from './Ornament.jsx'

// Words wrapped in *stars* in content.js render as red italic serif.
const words = motto.split(' ').map((w) => ({ w: w.replace(/\*/g, ''), em: w.startsWith('*') }))

export default function Motto() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (calm) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.mw', { opacity: 0.1, filter: 'blur(6px)' }, {
        opacity: 1, filter: 'blur(0px)', stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=140%', pin: true, scrub: 0.5 },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="motto" ref={root} data-scene="motto" aria-label="Motto">
      <span className="hud tl">03 — the motto</span>
      <div className="motto-print" aria-hidden="true"><NucleusMark /></div>
      <p className="motto-text">
        {words.map(({ w, em }, i) => (
          <span key={i} className={'mw' + (em ? ' em' : '')}>{w} </span>
        ))}
      </p>
      <span className="hud br">signal · clean</span>
    </section>
  )
}
