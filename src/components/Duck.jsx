import { useEffect, useRef } from 'react'
import { still as calm } from '../motion.jsx'

// The pixel pond: a full-screen low-res canvas (one art pixel = P screen pixels) that replaces the orb
// after the motto. An original red pixel duck, facing left, swims across it as you scroll from About
// to the end of Taste, paddling only while you scroll; after Taste it stops and just floats.
const P = 7
// o outline · h head light · l body red · m shade · d dark · b beak · e eye · w wing line
const DUCK = [
  '................oo......',
  '...............ollo.....',
  '.....oooo.....olllo.....',
  '....ohhhho...ollllo.....',
  '...ohhhhhho.ollllllo....',
  '...ohheohhhollllllllo...',
  '..obbhhhhhhllllwwllllo..',
  '.obbbbmhhhlllllllwllllo.',
  '..oooomhhllllllllllllmo.',
  '.....omlllllllllllllmmo.',
  '.....omllllllllllllmmdo.',
  '......ommmmmmmmmmmmmddo.',
  '.......oddddddddddddo...',
  '........oooooooooooo....',
]
const PAL = { o: '#1c0406', h: '#ff6b5e', l: '#e1252f', m: '#a8141d', d: '#6a0b12', b: '#ffcbb8', e: '#1c0406', w: '#8f1019' }
const SW = DUCK[0].length, SH = DUCK.length

export default function Duck() {
  const cv = useRef(null)

  useEffect(() => {
    const c = cv.current, g = c.getContext('2d')
    let W = 0, H = 0, ripples = [], raf = 0
    const size = () => {
      W = c.width = Math.ceil(innerWidth / P)
      H = c.height = Math.ceil(innerHeight / P)
      ripples = Array.from({ length: Math.round((W * H) / 240) }, () => ({
        x: Math.random() * W, y: Math.random() * H, len: 2 + Math.floor(Math.random() * 5), ph: Math.random() * 6.3, sp: 0.4 + Math.random(),
      }))
    }
    size()
    addEventListener('resize', size)

    const mod = (a, n) => ((a % n) + n) % n
    const duck = { x: -1, y: 0, face: 1, frame: 0, step: 0 }
    const wake = []
    let last = scrollY, prev = performance.now()

    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(0.05, (now - prev) / 1000)
      prev = now
      const sy = scrollY, dy = sy - last
      last = sy
      if (document.documentElement.dataset.bg !== 'pond') return

      // Swim range: About entering → Taste leaving
      const a = document.getElementById('about'), b = document.getElementById('taste')
      if (!a || !b) return
      const start = a.getBoundingClientRect().top + sy - innerHeight * 0.5
      const end = b.getBoundingClientRect().bottom + sy - innerHeight
      const p = Math.min(1, Math.max(0, (sy - start) / (end - start || 1)))
      const swimming = Math.abs(dy) > 0.5 && p > 0 && p < 1
      const k = innerWidth > 900 ? 2 : 1 // duck pixel size in art pixels: bigger on wide screens
      const dw = SW * k, dh = SH * k

      // Path in art pixels: three lazy laps across the pond, drifting up and down
      const tx = W * (0.5 - 0.4 * Math.cos(p * Math.PI * 3)) - dw / 2
      const ty = H * (0.52 + 0.26 * Math.sin(p * Math.PI * 5)) - dh / 2
      if (duck.x < 0) { duck.x = tx; duck.y = ty }
      const vx = tx - duck.x
      if (Math.abs(vx) > 0.3) duck.face = vx < 0 ? 1 : -1
      duck.x += (tx - duck.x) * (calm ? 1 : 0.08)
      duck.y += (ty - duck.y) * (calm ? 1 : 0.08)
      if (swimming && !calm) {
        duck.step += Math.abs(dy)
        if (duck.step > 70) {
          duck.step = 0
          duck.frame ^= 1
          // wake starts at the tail end
          wake.push({ x: duck.x + (duck.face > 0 ? dw - 4 * k : 4 * k), y: duck.y + dh - 1, age: 0 })
        }
      }

      const t = calm ? 0 : now / 1000
      const light = document.documentElement.dataset.theme === 'light'
      const rgb = light ? '200,20,31' : '225,37,47'
      g.clearRect(0, 0, W, H)

      // water ripples ‿, drifting sideways and sliding with scroll (parallax)
      for (const r of ripples) {
        const px = Math.round(mod(r.x + t * r.sp * 1.5, W)), py = Math.round(mod(r.y - (sy / P) * 0.35, H))
        g.fillStyle = `rgba(${rgb},${(0.1 + 0.1 * Math.sin(t * 1.4 + r.ph)).toFixed(3)})`
        g.fillRect(px, py, r.len, 1)
        g.fillRect(px - 1, py - 1, 1, 1)
        g.fillRect(px + r.len, py - 1, 1, 1)
      }

      // V-shaped wake behind the duck
      for (let i = wake.length - 1; i >= 0; i--) {
        const w = wake[i]
        w.age += dt
        if (w.age > 1.6) { wake.splice(i, 1); continue }
        const s = 1 + w.age * 7
        g.fillStyle = `rgba(${rgb},${(0.6 * (1 - w.age / 1.6)).toFixed(3)})`
        g.fillRect(Math.round(w.x - s), Math.round(w.y + s * 0.35), 2, 1)
        g.fillRect(Math.round(w.x + s), Math.round(w.y + s * 0.35), 2, 1)
      }

      // the duck: bobs one pixel while floating, head dips on the paddle frame
      const ox = Math.round(duck.x), bob = Math.sin(t * 2.4) > 0 ? 0 : 1
      const oy = Math.round(duck.y) + bob
      DUCK.forEach((row, y) => {
        for (let x = 0; x < SW; x++) {
          const ch = row[x]
          if (ch === '.') continue
          g.fillStyle = PAL[ch]
          const head = x < 11 && y < 9 ? duck.frame : 0
          g.fillRect(ox + (duck.face > 0 ? x : SW - 1 - x) * k, oy + (y + head) * k, k, k)
        }
      })
      // waterline ring
      g.fillStyle = `rgba(${rgb},${light ? 0.45 : 0.55})`
      g.fillRect(ox + 4 * k, oy + dh, dw - 8 * k, 1)
      if (bob) { g.fillRect(ox + 2 * k, oy + dh - 1, k, 1); g.fillRect(ox + dw - 3 * k, oy + dh - 1, k, 1) }
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size) }
  }, [])

  return <canvas ref={cv} className="pond" aria-hidden="true" />
}
