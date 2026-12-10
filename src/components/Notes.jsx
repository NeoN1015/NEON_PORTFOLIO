import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, calm, scroller, lite } from '../motion.jsx'
import DitherPic from './DitherPic.jsx'
import { Arrow } from './Ornament.jsx'
import { notes, notesWords } from '../content.js'

// Phones held upright get a tall plane with the words stacked top to bottom (positions from each item's p).
// Desktop keeps the wide plane at any window size.
// shortcut: picked once on load, so rotating a phone keeps the first layout until a reload
const tall = lite && innerWidth < 760 && innerHeight > innerWidth
const place = (list) => (tall ? list.map((o) => ({ ...o, x: o.p[0], y: o.p[1] })) : list)
const NOTES = place(notes), WORDS = place(notesWords)
const W = tall ? 1000 : 2200, H = tall ? 2860 : 1400, STEP = 22 // plane size and ruler unit (px per unit)
const CARD = 260, CARD_H = 330
const pad = (n) => String(n).padStart(2, '0')

// Callout frame around a big word: a box with clipped corners
function frame(x, y, w, h) {
  const k = 26
  return `M${x + k} ${y}H${x + w}L${x + w + k} ${y + k}V${y + h - k}L${x + w} ${y + h}H${x + k}L${x} ${y + h - k}V${y + k}Z`
}

// Full-screen plane. The section pins and scrolling flies a camera across it:
// the whole plane → each note in turn → the whole plane again, then the page moves on.
export default function Notes() {
  const root = useRef(null)
  const plane = useRef(null)
  const win = useRef(null)
  const readout = useRef(null)
  const trig = useRef(null)
  const showRef = useRef(null)
  const [active, setActive] = useState(-1)
  const [frames, setFrames] = useState([])

  // Measure each big word so its frame (and the elbow lines between frames) fit the real type
  useLayoutEffect(() => {
    const measure = () => setFrames([...plane.current.querySelectorAll('.plane-word')].map((el) => ({
      x: el.offsetLeft - 34, y: el.offsetTop - 30, w: el.offsetWidth + 40, h: el.offsetHeight + 46,
    })))
    measure()
    document.fonts?.ready.then(measure)
  }, [])

  useLayoutEffect(() => {
    const vw = () => win.current.clientWidth, vh = () => win.current.clientHeight
    // camera keyframes in plane px: centre point and scale
    const whole = () => {
      if (!tall) return { cx: W / 2, cy: H / 2, s: Math.min(vw() / (W + 160), vh() / (H + 200)) }
      // tall plane: fit it between the HUD labels (top) and the log + dial (bottom)
      const top = 96, bot = 136, s = Math.min(vw() / (W + 60), (vh() - top - bot) / H)
      return { cx: W / 2, cy: H / 2 + (bot - top) / 2 / s, s }
    }
    const at = (n) => ({ cx: n.x + CARD / 2, cy: n.y + CARD_H / 2, s: Math.min(1.7, Math.max(0.55, Math.min((vh() * 0.55) / CARD_H, (vw() * 0.8) / CARD))) })
    const keys = () => [whole(), ...NOTES.map(at), whole()]
    let last = -2
    const apply = (cam) => {
      const x = vw() / 2 - cam.cx * cam.s, y = vh() / 2 - cam.cy * cam.s
      plane.current.style.transform = `translate(${x}px, ${y}px) scale(${cam.s})`
      readout.current.innerHTML = `E <b>${(cam.cx / STEP).toFixed(1)}</b> · S <b>${(cam.cy / STEP).toFixed(1)}</b> · scale 1 : <b>${(1 / cam.s).toFixed(2)}</b>`
    }
    const show = (f) => {
      const K = keys(), i = Math.min(K.length - 2, Math.floor(f)), t = f - i
      // hold on each stop for the first 35% of its segment, then travel
      const u = Math.min(1, Math.max(0, (t - 0.35) / 0.65)), e = u * u * (3 - 2 * u)
      const a = K[i], b = K[i + 1]
      // zoom out a little mid-flight so the camera arcs instead of sliding
      const dip = Math.sin(e * Math.PI) * 0.22
      apply({ cx: a.cx + (b.cx - a.cx) * e, cy: a.cy + (b.cy - a.cy) * e, s: (a.s + (b.s - a.s) * e) * (1 - dip) })
      const near = Math.round(f) - 1
      const n = near >= 0 && near < NOTES.length ? near : -1
      if (n !== last) { last = n; setActive(n) }
    }
    const stops = NOTES.length + 1
    showRef.current = show
    if (calm) { show(0); return }
    const ctx = gsap.context(() => {
      // the window rises and grows into place as it arrives, instead of a panel popping up
      gsap.fromTo(win.current, { scale: 0.82, y: 60, opacity: 0.3 }, {
        scale: 1, y: 0, opacity: 1, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top top', scrub: true },
      })
      trig.current = ScrollTrigger.create({
        trigger: root.current, start: 'top top', end: `+=${stops * 75}%`, pin: true, scrub: true,
        onUpdate: (self) => show(self.progress * stops),
        onRefresh: (self) => show(self.progress * stops),
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const goTo = (i) => {
    const st = trig.current
    if (!st) { showRef.current?.(i + 1); return } // reduced motion: jump the camera, no scroll
    const stops = NOTES.length + 1
    const f = i < 0 ? 0 : i + 1 + 0.15
    scroller.to(st.start + (f / stops) * (st.end - st.start))
  }

  const route = NOTES.map((n, i) => `${i ? 'L' : 'M'}${n.x + CARD / 2} ${n.y + 70}`).join(' ')
  const elbows = frames.slice(1).map((b, i) => {
    const a = frames[i]
    const x1 = a.x + a.w * 0.5, y1 = a.y + a.h, x2 = b.x + b.w * 0.5, y2 = b.y
    const my = (y1 + y2) / 2
    return `M${x1} ${y1}V${my}H${x2}V${y2}`
  })
  const ticks = (len) => Array.from({ length: Math.floor(len / STEP) + 1 }, (_, i) => i)
  const cur = active >= 0 ? notes[active] : null

  return (
    <section className="notes" id="notes" data-scene="notes" ref={root} aria-label="Notes: where are you going?">
      <div className="n-win" ref={win}>
      <div className="plane" ref={plane} style={{ width: W, height: H }}>
        <div className="ruler-x" aria-hidden="true">
          {ticks(W).map((i) => <i key={i} className={i % 4 ? '' : 'big'} style={{ left: i * STEP }}>{i % 4 ? '' : pad(i)}</i>)}
        </div>
        <div className="ruler-y" aria-hidden="true">
          {ticks(H).map((i) => <i key={i} className={i % 4 ? '' : 'big'} style={{ top: i * STEP }}>{i % 4 ? '' : pad(i)}</i>)}
        </div>
        <svg className="plane-lines" width={W} height={H} aria-hidden="true">
          {frames.map((f, i) => <path key={i} d={frame(f.x, f.y, f.w, f.h)} className="word-frame" />)}
          {elbows.map((d, i) => <path key={i} d={d} className="word-link" />)}
          <path d={route} className="route" />
          {NOTES.map((n, i) => (
            <g key={n.title}>
              <rect x={n.x - 5} y={n.y - 5} width="10" height="10" className="route-node" />
              <rect x={n.x + CARD - 5} y={n.y + CARD_H - 5} width="10" height="10" className="route-node" />
              <line x1={n.x + CARD / 2} y1={n.y + 70} x2={frames[i % Math.max(1, frames.length)]?.x ?? n.x} y2={frames[i % Math.max(1, frames.length)]?.y ?? n.y} className="tie" />
            </g>
          ))}
        </svg>
        {WORDS.map((w, i) => (
          <div key={w.text} className="plane-word" style={{ left: w.x, top: w.y }}>
            <span className="mono">{pad(i + 1)} · baseline {Math.round(w.y / STEP)} · cap 6</span>
            <b>{w.text}</b>
          </div>
        ))}
        {NOTES.map((n, i) => (
          <article key={n.title} className={'note' + (i === active ? ' on' : '')} style={{ left: n.x, top: n.y, width: CARD }}>
            <DitherPic glyph={n.glyph} seed={i + 21} w={120} h={74} />
            <div className="note-meta mono"><span>{pad(i + 1)} · {n.tag}</span><span>{n.date}</span></div>
            <h3>{n.title}</h3>
            <p>{n.body}</p>
            <span className="mono note-read">note {pad(i + 1)} of {pad(NOTES.length)} <Arrow dir="right" /></span>
          </article>
        ))}
      </div>

      <span className="hud n-tl">07 — notes · a plane</span>
      <span className="hud n-tr">{calm ? 'pick a note below' : 'keep scrolling — the camera travels'}</span>
      <span className="hud n-side" aria-hidden="true">field notes · Muntinlupa · {new Date().getFullYear()}</span>
      <div className="n-foot">
        <span className="mono" ref={readout} />
        <p className="log mono">log <em>{cur ? cur.title : 'Where are you going?'}</em></p>
        <div className="note-dial" role="group" aria-label="Jump to a note">
          {NOTES.map((n, i) => (
            <button key={n.title} type="button" aria-pressed={i === active} onClick={() => goTo(i)} title={n.title}>{pad(i + 1)}</button>
          ))}
        </div>
      </div>
      </div>
    </section>
  )
}
