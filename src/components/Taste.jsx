import { useLayoutEffect, useRef } from 'react'
import { gsap, calm } from '../motion.jsx'
import Glyph from './Glyphs.jsx'
import DitherPic from './DitherPic.jsx'
import { taste } from '../content.js'

// Sticky title on the left; the taste cards are sticky too and pile up like prints on a desk,
// each one pushing the one beneath it back as it arrives.
export default function Taste() {
  const root = useRef(null)
  useLayoutEffect(() => {
    if (calm) return
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.t-card')
      cards.forEach((card, i) => {
        const next = cards[i + 1]
        if (!next) return
        // explicit start: tweening from filter "none" goes through brightness(0) and blacks the card out
        gsap.fromTo(card, { scale: 1, filter: 'brightness(1)', rotate: 0 }, {
          scale: 0.9, filter: 'brightness(.82)', rotate: i % 2 ? 1.5 : -1.5, ease: 'none',
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="taste" id="taste" data-scene="taste" ref={root}>
      <aside className="taste-side">
        <span className="hud">06 — taste</span>
        <h2 className="mega">TASTE</h2>
        <p className="tile-body">What I play and watch when nobody is grading it.</p>
      </aside>
      <div className="t-stack">
        {taste.map((t, i) => (
          <article key={t.title} className={'t-card' + (i % 2 ? ' red' : '')} style={{ '--i': i }}>
            <header className="mono t-head"><span>{t.n} · {t.cat}</span><span>{String(i + 1).padStart(2, '0')} / {String(taste.length).padStart(2, '0')}</span></header>
            <div className="t-art">
              <DitherPic glyph={t.glyph} seed={i + 11} w={150} h={90} />
              <Glyph name={t.glyph} className="t-glyph" />
            </div>
            <h3 className="taste-name">{t.title}</h3>
            <p className="mono">{t.meta}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
