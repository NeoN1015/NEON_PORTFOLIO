import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, calm, stage, Chars } from '../motion.jsx'
import { me, hero, links } from '../content.js'
import { PixelDuck, Arrow, NucleusMark } from './Ornament.jsx'

const TICKS = Array.from({ length: 61 }, (_, i) => i)
const MARKS = ['0.3', '0.5', '1', '1.5', '2', '3', '5', '10', '∞']
// Notes pinned to the nucleus: a = point on its rim (deg, clockwise from right), label offset in rim radii
const CALLS = [
  { a: 200, lx: -2.25, ly: -0.6, side: 'l' },
  { a: 150, lx: -1.95, ly: 0.95, side: 'l' },
  { a: -30, lx: 1.6, ly: -0.95, side: 'r' },
]

function useViewport() {
  const [v, set] = useState({ w: innerWidth, h: innerHeight })
  useEffect(() => {
    const f = () => set({ w: innerWidth, h: innerHeight })
    addEventListener('resize', f)
    return () => removeEventListener('resize', f)
  }, [])
  return v
}
// On-screen radius of the nucleus at its centred pose (matches energy.js: narrow screens scale it by .62)
const rimRadius = (w, h) => 0.29 * h * (w < 760 ? 0.62 : 1)

// The opening, pinned. Act 1: scrolling turns the lens ring and the sentence comes into focus.
// Act 2: the sentence falls away except two things. The red dot of the "i" in "is" flies to the centre
// and swells into the nucleus; ENGINEER lifts to the top-left and completes itself as ENGINEERED,
// then the rest of the screen arrives: "by curiosity.", notes pinned to the nucleus, the nav.
export default function FocusIntro() {
  const root = useRef(null)
  const readout = useRef(null)
  const { w, h } = useViewport()
  const R = rimRadius(w, h)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const q = (s) => root.current.querySelector(s)
      const role = q('.role'), anchor = q('.intro-anchor'), dot = q('.idot'), txt = q('.role-txt'), ghost = q('.role-ghost')
      // ENGINEER decodes into the headline: settled letters from the left, random glyphs ahead of them
      const START = me.role.toUpperCase(), END = hero.big, GL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ/<>#'
      const decode = (p) => {
        if (p <= 0) return (txt.textContent = START)
        if (p >= 1) return (txt.textContent = END)
        const n = Math.round(START.length + (END.length - START.length) * p), done = (p * 1.3 - 0.3) * END.length
        let out = ''
        for (let i = 0; i < n; i++) out += i < done || END[i] === ' ' ? END[i] : GL[(Math.random() * GL.length) | 0]
        txt.textContent = out
      }
      const sec = () => root.current.getBoundingClientRect()
      // Positions are read from the screen with the element's own transform taken back out,
      // so they stay right if the trigger refreshes halfway through the animation.
      const roleX = () => anchor.getBoundingClientRect().left - (role.getBoundingClientRect().left - gsap.getProperty(role, 'x'))
      const roleY = () => anchor.getBoundingClientRect().top - (role.getBoundingClientRect().top - gsap.getProperty(role, 'y'))
      const nuc = q('.nuc'), move = gsap.parseEase('power3.inOut'), grow = gsap.parseEase('sine.in')
      const clamp = (v) => Math.min(1, Math.max(0, v))
      const vw = () => root.current.clientWidth, vh = () => root.current.clientHeight
      const sync = (st) => {
        const t = tl ? tl.time() : 0
        if (readout.current) readout.current.textContent = t < 1 ? (0.3 + t ** 2 * 9.7).toFixed(2) + ' m' : '∞'
        // The drawn nucleus is laid out at full size and scaled down onto the i's tittle (.idot, invisible).
        // It travels to the centre, then grows; the WebGL nucleus grows with it at the same size and takes over
        // (Framed mode has no WebGL, so CSS keeps the drawn one). Computed from time, so resizes can't desync it.
        const W = vw(), H = vh(), R = rimRadius(W, H), a = dot.getBoundingClientRect(), s = sec()
        const ax = a.left + a.width / 2 - s.left, ay = a.top + a.height / 2 - s.top
        const m = move(clamp((t - 1.3) / 0.7)), g = grow(clamp((t - 2.0) / 0.9))
        const s0 = a.width / (2 * R * 0.86) // the drawn core fills ~86% of its box
        const sc = s0 + (1 - s0) * g
        gsap.set(nuc, { width: 2 * R, height: 2 * R, x: ax + (W / 2 - ax) * m - R, y: ay + (H / 2 - ay) * m - R, scale: sc })
        const e = g > 0 ? sc : 0
        stage.intro = e
        // ink to red through CSS variables, so the colour follows the theme (a tween would freeze one theme's ink)
        role.style.color = `color-mix(in srgb, var(--red) ${Math.round(clamp((t - 1.4) / 0.9) * 100)}%, var(--ink))`
        decode(clamp((t - 1.7) / 0.8)) // from time, not a tween event, so a jump or reload can't leave it stale
        const op = 1 - clamp((e - 0.12) / 0.3)
        nuc.style.opacity = String(op)
        nuc.style.setProperty('--g', g.toFixed(3))
        nuc.style.visibility = op > 0 ? '' : 'hidden'
        stage.introOn = st ? st.progress < 1 : false
        stage.introEnd = st ? st.end : 0
      }

      let tl = null
      tl = gsap.timeline(calm ? { paused: true } : {
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=320%', pin: true, scrub: 0.6, invalidateOnRefresh: true, onRefresh: (st) => { sync(st); requestAnimationFrame(() => sync(st)) } },
      })
      tl.fromTo('.intro-line', { filter: 'blur(12px)', opacity: 0.55 }, { filter: 'blur(0px)', opacity: 1, ease: 'power2.out', duration: 1 })
        .fromTo('.intro-line b', { textShadow: '-14px 0 rgba(255,90,79,.7), 14px 0 rgba(243,236,232,.35)' },
          { textShadow: '0px 0 rgba(255,90,79,0), 0px 0 rgba(243,236,232,0)', duration: 1 }, 0)
        .fromTo('.ruler-track', { xPercent: 0 }, { xPercent: -33, duration: 1, ease: 'none' }, 0)
        .to('.cue', { opacity: 0, duration: 0.2 }, 0)
        .addLabel('reveal', 1.2)
        .to('.intro .fade', { opacity: 0, y: -26, duration: 0.45, stagger: 0.05, ease: 'power2.in' }, 'reveal')
        .to('.plus', { opacity: 0, duration: 0.3 }, 'reveal')
        // the i-dot: to the centre, then swell to the nucleus' size
        .to(role, { x: roleX, y: roleY, scale: () => anchor.offsetWidth / ghost.offsetWidth, duration: 0.9, ease: 'power3.inOut' }, 'reveal+=0.2')
        .to('.intro .tl, .intro .tr', { opacity: 0, duration: 0.3 }, 'reveal+=0.9')
        .fromTo('.op-head', { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.5 }, 'reveal+=1.1')
        .fromTo('.op-serif .ch', { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.025, duration: 0.5, ease: 'power3.out' }, 'reveal+=1.25')
        .fromTo('.call-line', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, stagger: 0.12 }, 'reveal+=1.5')
        .fromTo('.call-ring, .call-dot', { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.06 }, 'reveal+=1.5')
        .fromTo('.call-in', { opacity: 0, x: (i) => (CALLS[i].side === 'l' ? 16 : -16) }, { opacity: 1, x: 0, duration: 0.45, stagger: 0.12 }, 'reveal+=1.7')
        .fromTo('.op-scale, .op-foot', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45 }, 'reveal+=1.8')
        .to({}, { duration: 0.6 }) // hold the finished screen a moment before the page moves on

      if (calm) { tl.progress(1); sync(null); return }
      // follow the scrubbed timeline (not the raw scroll) so the nucleus grows in step with the dot
      tl.eventCallback('onUpdate', () => sync(tl.scrollTrigger))
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="intro" id="top" ref={root} data-scene="intro" aria-label="Introduction">
      <span className="hud tl">{me.handle} — plate 01<i className="reticle" aria-hidden="true" /></span>
      <span className="hud tr"><span className="focus-label">in focus</span> <b ref={readout}>0.30 m</b></span>
      <span className="hud bl"><span className="cue">entering · scroll to focus <Arrow dir="down" /></span></span>

      <div className="intro-block">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <i key={i} className={'plus p' + i} aria-hidden="true" />)}
        <h1 className="intro-line" aria-label={`My name is ${me.name}; and I'm ${/^[aeiou]/i.test(me.role) ? 'an' : 'a'} ${me.role}.`}>
          <span aria-hidden="true">
            <span className="fade serif">My name</span>{' '}
            <span className="istem serif"><span className="fade">ı</span><i className="idot" /></span><span className="fade serif">s</span>{' '}
            <b className="fade">{me.name.toUpperCase()};</b>
            <br />
            <span className="fade serif">and I'm {/^[aeiou]/i.test(me.role) ? 'an' : 'a'}</span>{' '}
            <b className="role"><span className="role-txt">{me.role.toUpperCase()}</span><span className="role-ghost">{hero.big}</span></b>
          </span>
        </h1>
        <div className="ruler fade" aria-hidden="true">
          <div className="ruler-track">
            {TICKS.map((i) => <i key={i} className={i % 5 ? '' : 'long'} />)}
            <div className="ruler-marks">{MARKS.map((m) => <span key={m}>{m}</span>)}</div>
          </div>
          <span className="ruler-needle" />
        </div>
      </div>
      <span className="intro-anchor" aria-hidden="true" />
      <div className="nuc" aria-hidden="true"><NucleusMark /></div>

      {/* ---- the resolved screen ---- */}
      <header className="op-head">
        <a href="#top" className="logo"><PixelDuck size={30} /> NeoN</a>
        <nav className="nav-links" aria-label="Main">
          <a href="#about">About</a>
          <a href="#works">Works</a>
          <a href="#practice">Practice</a>
          <a href="#notes">Notes</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <svg className="op-lines" width={w} height={h} aria-hidden="true">
        {CALLS.map((c, i) => {
          const a = (c.a * Math.PI) / 180
          const px = w / 2 + Math.cos(a) * R * 0.92, py = h / 2 + Math.sin(a) * R * 0.92
          return (
            <g key={i}>
              <line x1={px} y1={py} x2={w / 2 + c.lx * R} y2={h / 2 + c.ly * R} className="call-line" pathLength="1" />
              <circle cx={px} cy={py} r="9" className="call-ring" />
              <circle cx={w / 2 + c.lx * R} cy={h / 2 + c.ly * R} r="2.5" className="call-dot" />
            </g>
          )
        })}
      </svg>
      {CALLS.map((c, i) => (
        <p key={i} className={'call call-' + c.side} style={{ left: w / 2 + c.lx * R, top: h / 2 + c.ly * R }}>
          <span className="call-in">
            <span className="mono">{'ABC'[i]}</span>
            <em>{hero.tags[i][0]}</em><br /><em>{hero.tags[i][1]}</em>
          </span>
        </p>
      ))}

      <p className="op-serif"><Chars text={hero.serif} /></p>
      <div className="op-scale" aria-hidden="true">
        <em>The nucleus</em>
        <span className="op-ticks">{Array.from({ length: 21 }, (_, i) => <i key={i} className={i === 10 ? 'on' : ''} />)}</span>
        <span className="mono"><span>03</span><b>01</b><span>02</span></span>
      </div>
      <footer className="op-foot">
        <span className="mono">{hero.foot}</span>
        <span className="foot-links">
          {links.map((l) => <a key={l.label} href={l.url} target="_blank" rel="noreferrer">{l.label} <Arrow /></a>)}
          <a href="#contact">Email <Arrow /></a>
        </span>
      </footer>
    </section>
  )
}
