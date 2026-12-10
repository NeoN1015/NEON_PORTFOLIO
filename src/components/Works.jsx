import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, calm } from '../motion.jsx'
import Glyph from './Glyphs.jsx'
import { Arrow } from './Ornament.jsx'
import DitherPic from './DitherPic.jsx'
import { projects } from '../content.js'

const pad = (n) => String(n).padStart(2, '0')

// Left: a sticky "viewfinder" (title, rolling counter, the current project's specimen drawing).
// Right: the project plates scroll past; whichever crosses the middle of the screen drives the left.
export default function Works() {
  const root = useRef(null)
  const [cur, setCur] = useState(0)

  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setCur(Number(e.target.dataset.i))
    }, { rootMargin: '-50% 0px -50% 0px' })
    root.current.querySelectorAll('.plate').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useLayoutEffect(() => {
    if (calm) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.plate').forEach((el) => {
        gsap.fromTo(el, { opacity: 0.15, y: 80, scale: 0.94 }, {
          opacity: 1, y: 0, scale: 1, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 45%', scrub: 0.5 },
        })
        gsap.fromTo(el.querySelector('.dither'), { clipPath: 'inset(0 100% 0 0)' }, {
          clipPath: 'inset(0 0% 0 0)', ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 35%', scrub: 0.5 },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const p = projects[cur]
  return (
    <section className="works" id="works" data-scene="works" ref={root}>
      <aside className="works-side">
        <span className="hud">05 — the work</span>
        <h2 className="mega">WORKS</h2>
        <div className="counter" aria-hidden="true">
          <span className="roll"><span style={{ transform: `translateY(${(-cur * 100) / projects.length}%)` }}>{projects.map((_, i) => <b key={i}>{pad(i + 1)}</b>)}</span></span>
          <span className="of">/ {pad(projects.length)}</span>
        </div>
        <div className="finder">
          <span className="cross-h" /><span className="cross-v" />
          <span className="corner a" /><span className="corner b" /><span className="corner c" /><span className="corner d" />
          {projects.map((q, i) => <Glyph key={q.title} name={q.glyph} className={i === cur ? 'on' : ''} />)}
          <span className="mono f-tl">specimen {pad(cur + 1)}</span>
          <span className="mono f-br">bearing {pad((cur * 47 + 60) % 360)}°</span>
        </div>
        <p className="mono side-now" aria-live="polite">{p.kind} — <b>{p.title}</b></p>
      </aside>

      <div className="plates">
        <p className="tile-body plates-lede">{projects.length} builds, newest first. Hardware that senses, software that decides, and screens people use.</p>
        {projects.map((q, i) => (
          <article key={q.title} className={'plate' + (i % 2 ? ' alt' : '')} data-i={i}>
            <div className="plate-pic">
              <DitherPic glyph={q.glyph} seed={i + 3} w={160} h={96} />
              <span className="mono pic-cap">fig. {pad(i + 1)} — {q.title.toLowerCase()}</span>
            </div>
            <div className="plate-text">
              <span className="mono">{pad(i + 1)} · {q.kind}</span>
              <h3 className="work-name">{q.title}</h3>
              <p className="tile-body">{q.line}</p>
              <ul className="tags">{q.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              {q.links.length > 0 && (
                <div className="work-links">
                  {q.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} <Arrow /></a>)}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
