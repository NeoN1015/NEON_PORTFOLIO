import { useLayoutEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, calm, scroller, stage } from './motion.jsx'
import { createEnergy, KEYS } from './three/energy.js'
import { HalftoneDefs } from './components/Ornament.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import FocusIntro from './components/FocusIntro.jsx'
import Motto from './components/Motto.jsx'
import AboutGrid from './components/AboutGrid.jsx'
import Works from './components/Works.jsx'
import Practice from './components/Practice.jsx'
import Taste from './components/Taste.jsx'
import Notes from './components/Notes.jsx'
import Contact from './components/Contact.jsx'
import Duck from './components/Duck.jsx'

export default function App() {
  const canvas = useRef(null)

  useLayoutEffect(() => {
    // Reloads start from the top: a restored position lands before the pinned scenes exist and leaves them
    // half-built. ScrollTrigger keeps its own scroll memory, so clear that too.
    ScrollTrigger.clearScrollMemory('manual')
    if (!location.hash) scrollTo(0, 0)
    // Smooth scrolling, driven by GSAP's clock so ScrollTrigger stays in sync
    let lenis
    const tick = (t) => lenis.raf(t * 1000)
    if (!calm) {
      lenis = new Lenis({ lerp: 0.09 })
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      scroller.to = (y) => lenis.scrollTo(y, { duration: 1.2 })
    }
    const onLink = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const el = document.querySelector(a.getAttribute('href'))
      if (!el) return
      e.preventDefault()
      if (lenis) lenis.scrollTo(el, { duration: 1.6 })
      else el.scrollIntoView()
    }
    document.addEventListener('click', onLink)

    // The 3D scene eases between the keyframe of each section (data-scene name), by scroll position
    const sections = [...document.querySelectorAll('[data-scene]')]
    const keys = sections.map((el) => KEYS[el.dataset.scene])
    const sts = sections.map((el) => ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top' }))
    const state = { ...KEYS.intro }
    const getState = () => {
      const y = scrollY
      const mids = sts.map((st) => (st.start + st.end) / 2)
      if (stage.introEnd) mids[0] = stage.introEnd // the opening holds its pose until its pin lets go
      let i = 0
      while (i < mids.length - 1 && y > mids[i + 1]) i++
      const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)]
      const span = mids[i + 1] - mids[i] || 1
      const t = i === mids.length - 1 ? 0 : Math.min(1, Math.max(0, (y - mids[i]) / span))
      const s = t * t * (3 - 2 * t)
      for (const k in state) state[k] = a[k] + (b[k] - a[k]) * s
      if (stage.introOn) {
        // during the intro the nucleus is exactly as big as the swelling i-dot (stage.intro = its radius ratio)
        const e = stage.intro
        for (const k in state) state[k] = KEYS.intro[k]
        state.s = 0.001 + KEYS.intro.s * e
        state.glow = KEYS.intro.glow * e
        if (canvas.current) canvas.current.style.opacity = e > 0 ? 1 : 0 // no stray ember while the name focuses
      } else if (canvas.current) canvas.current.style.opacity = ''
      return state
    }
    const stop = createEnergy(canvas.current, getState, { still: calm })
    // After the motto the orb gives way to the pixel pond; it comes back for the contact finale.
    // Read from live positions every frame, so late font loads or pins can't leave it stale.
    const about = document.getElementById('about'), notes = document.getElementById('notes')
    const pond = () => {
      const on = about.getBoundingClientRect().top < innerHeight * 0.55 && notes.getBoundingClientRect().bottom > innerHeight * 0.45
      const d = document.documentElement.dataset
      if ((d.bg === 'pond') !== on) d.bg = on ? 'pond' : ''
    }
    gsap.ticker.add(pond)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    ScrollTrigger.refresh()

    return () => {
      stop()
      gsap.ticker.remove(pond)
      sts.forEach((st) => st.kill())
      document.removeEventListener('click', onLink)
      if (lenis) { gsap.ticker.remove(tick); lenis.destroy() }
    }
  }, [])

  return (
    <>
      <HalftoneDefs />
      <canvas ref={canvas} className="stage" aria-hidden="true" />
      <Duck />
      <div className="grain" aria-hidden="true" />
      <div className="frame-dots" aria-hidden="true" />
      <ThemeToggle />
      <FocusIntro />
      <main>
        <Motto />
        <AboutGrid />
        <Works />
        <Practice />
        <Taste />
        <Notes />
        <Contact />
      </main>
    </>
  )
}
