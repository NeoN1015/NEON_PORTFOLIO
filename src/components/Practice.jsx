import { useEffect, useMemo, useRef, useState } from 'react'
import { Board, Tile } from './Bento.jsx'
import { practice } from '../content.js'


const rnd = (a, b) => a + Math.random() * (b - a)
const sign = () => (Math.random() < 0.5 ? -1 : 1)

// The grid floats in 3D. Each time you reach a new field it swings to a fresh random angle,
// and that field's tools rise out of the board as blocks of random height.
function SkillGrid({ hot }) {
  const cells = useMemo(() => {
    // 8×8 grid: quadrant q occupies cols (q%2)*4.., rows floor(q/2)*4..
    const c = Array.from({ length: 64 }, () => null)
    practice.fields.forEach((f, q) => {
      // each field scatters its tools over its own quadrant in a fresh random order, so no two look alike
      const spots = Array.from({ length: 16 }, (_, i) => i).sort(() => Math.random() - 0.5)
      f.tools.forEach((tool, i) => {
        const s = spots[i]
        c[(Math.floor(q / 2) * 4 + Math.floor(s / 4)) * 8 + (q % 2) * 4 + (s % 4)] = { tool, q }
      })
    })
    return c
  }, [])
  const pose = useMemo(() => ({
    // phones get a gentler tilt so the small labels stay readable
    a: sign() * rnd(9, 18) * (innerWidth < 760 ? 0.5 : 1), b: sign() * rnd(10, 22) * (innerWidth < 760 ? 0.5 : 1), z: rnd(-5, 5),
    // a random handful of tools are raised even before you reach a field
    lift: cells.map((c) => (c && Math.random() < (hot < 0 ? 0.25 : 0.12) ? rnd(16, 34) : 0)),
    hotLift: cells.map(() => rnd(26, 64)),
  }), [hot, cells])

  return (
    <div className="skill-3d">
      <div
        className={'skill-grid ' + (pose.b > 0 ? 'wl' : 'wr') + ' ' + (pose.a > 0 ? 'wb' : 'wt')}
        role="list" aria-label="Skills"
        style={{ transform: `rotateX(${pose.a}deg) rotateY(${pose.b}deg) rotateZ(${pose.z}deg)` }}
      >
        {practice.fields.map((f, q) => (
          <span key={f.title} className={'quad-label q' + q + (q === hot ? ' hot' : '')}>{String(q + 1).padStart(2, '0')} {f.title}</span>
        ))}
        {cells.map((c, i) => {
          const isHot = c && c.q === hot
          const d = c ? (isHot ? pose.hotLift[i] : pose.lift[i]) : 0
          return (
            <span key={i} className={'cell' + (c ? ' on' : '') + (isHot ? ' hot' : '') + (d ? ' up' : '')} style={{ '--d': d + 'px' }} role={c ? 'listitem' : undefined}>
              {c?.tool}
            </span>
          )
        })}
      </div>
    </div>
  )
}

// The fields scroll on the left; the sticky skill grid lights up the quadrant you are reading.
export default function Practice() {
  const wrap = useRef(null)
  const [hot, setHot] = useState(-1)
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setHot(Number(e.target.dataset.q))
    }, { rootMargin: '-45% 0px -45% 0px' })
    wrap.current.querySelectorAll('.field-tile').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section className="resolution" id="practice" data-scene="practice">
      <div className="practice-wrap" ref={wrap}>
        <Board className="practice-board" label="Practice">
          <Tile w={12} h={4} tone="grey" code="12 × 4 — practice">
            <h2 className="mega">PRACTICE</h2>
            <p className="tile-body">{practice.blurb}</p>
          </Tile>
          {practice.fields.map((f, i) => (
            <Tile key={f.title} w={12} h={6} tone={i === hot ? 'ink' : 'grey'} code={`${String(i + 1).padStart(2, '0')} / ${String(practice.fields.length).padStart(2, '0')}`} className="field-tile" data-q={i}>
              <span className="field-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="field-name">{f.title}</h3>
              <p className="tile-body">{f.line}</p>
              <ul className="tags">{f.tools.map((t) => <li key={t}>{t}</li>)}</ul>
            </Tile>
          ))}
        </Board>
        <SkillGrid hot={hot} />
      </div>
    </section>
  )
}
