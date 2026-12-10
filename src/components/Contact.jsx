import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, calm } from '../motion.jsx'
import { me, links } from '../content.js'
import { useClock } from './AboutGrid.jsx'
import { PixelDuck, Arrow } from './Ornament.jsx'

export default function Contact() {
  const root = useRef(null)
  const [copied, setCopied] = useState(false)
  const time = useClock(me.tz)

  useLayoutEffect(() => {
    if (calm) return
    const ctx = gsap.context(() => {
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 60%' } })
        .from('.big-mail', { yPercent: 40, opacity: 0, duration: 1.1, ease: 'expo.out' })
        .from('.contact-grid > *', { opacity: 0, y: 24, stagger: 0.08, duration: 0.8, ease: 'expo.out' }, 0.3)
    }, root)
    return () => ctx.revert()
  }, [])

  const [user, domain] = me.email.split('@')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(me.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false) // clipboard blocked: the address is still shown as text
    }
  }

  return (
    <section className="contact" id="contact" ref={root} data-scene="contact">
      <span className="hud">08 — full resolution</span>
      <a className="big-mail" href={'mailto:' + me.email}>
        {user}<wbr /><em>@{domain}</em>
      </a>
      <div className="contact-grid">
        <div className="c-cell">
          <button type="button" onClick={copy} className="copy">{copied ? 'Copied ✓' : 'Copy address'}</button>
          <p className="mono">or tap the address to write.</p>
        </div>
        <div className="c-cell">
          <span className="mono">elsewhere</span>
          <div className="contact-links">
            {links.map((l) => <a key={l.label} href={l.url} target="_blank" rel="noreferrer">{l.label} <Arrow /></a>)}
          </div>
        </div>
        <div className="c-cell">
          <span className="mono">in {me.city}</span>
          <p className="mono">local time <b>MNL {time}</b></p>
        </div>
        <a href="#top" className="c-cell back">
          <PixelDuck size={56} />
          <span className="mono">Back to the lens <Arrow dir="up" /></span>
        </a>
      </div>
      <footer className="foot">
        <span className="mono">© {new Date().getFullYear()} {me.full} · {me.handle}</span>
      </footer>
    </section>
  )
}
