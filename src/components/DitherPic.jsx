import { useEffect, useRef } from 'react'
import { drawGlyph } from './Glyphs.jsx'

// A small "photograph" made like the duck: a lit scene with the note's drawing in it,
// ordered-dithered down to four reds. Same pixel language as the duck, no stock photos.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16)
const RAMP = [[20, 6, 7], [122, 15, 20], [225, 37, 47], [255, 196, 186]]

function rand(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647 }

export default function DitherPic({ glyph, seed = 1, w = 120, h = 80 }) {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, g = c.getContext('2d', { willReadFrequently: true })
    const r = rand(seed * 9301 + 49297)
    // a light falling from one side, like a window
    const lx = r() * w, ly = r() * h * 0.6
    const grad = g.createRadialGradient(lx, ly, 2, lx, ly, w * (0.7 + r() * 0.5))
    grad.addColorStop(0, '#fff'); grad.addColorStop(0.5, '#777'); grad.addColorStop(1, '#000')
    g.fillStyle = grad; g.fillRect(0, 0, w, h)
    // a shaft of light across the frame
    g.save(); g.globalAlpha = 0.25; g.fillStyle = '#fff'
    g.translate(lx, 0); g.rotate(0.4 - r() * 0.8); g.fillRect(-w * 0.12, 0, w * 0.24, h * 2); g.restore()
    const size = h * 0.8
    drawGlyph(g, glyph, (w - size) / 2 + (r() - 0.5) * 16, (h - size) / 2, size, '#fff', '#bbb')
    // ordered dither to the red ramp
    const img = g.getImageData(0, 0, w, h), d = img.data
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      const v = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255
      const t = BAYER[(y % 4) * 4 + (x % 4)]
      const lv = Math.min(3, Math.floor(v * 3 + t))
      const [R, G, B] = RAMP[lv]
      d[i] = R; d[i + 1] = G; d[i + 2] = B; d[i + 3] = 255
    }
    g.putImageData(img, 0, 0)
  }, [glyph, seed, w, h])
  return <canvas ref={ref} width={w} height={h} className="dither" aria-hidden="true" />
}
