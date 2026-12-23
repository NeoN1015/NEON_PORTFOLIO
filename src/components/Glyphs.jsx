// Drawings as data (viewBox 0 0 200 200), so they render both as SVG and onto canvas.
// [kind, props, style]: style r = ring/line stroke, f = red fill, d = dashed stroke
export const GLYPHS = {
  wave: [['circle', { cx: 100, cy: 100, r: 70 }, 'r'], ['path', { d: 'M30 100h30l12-34 18 70 16-56 12 20h52' }, 'r']],
  till: [['rect', { x: 45, y: 40, w: 110, h: 80 }, 'r'], ['rect', { x: 60, y: 55, w: 80, h: 22 }, 'f'], ['path', { d: 'M35 160h130l-14-40H49z' }, 'r'], ['path', { d: 'M70 140h60' }, 'r']],
  // a horned dragon's head over its health bar (Sprint Slayer)
  boss: [['path', { d: 'M58 74L36 16l48 34zM142 74l22-58-48 34z' }, 'f'], ['path', { d: 'M58 74L36 16l48 34M142 74l22-58-48 34' }, 'r'], ['path', { d: 'M54 86a46 40 0 0 1 92 0v22a46 36 0 0 1-92 0z' }, 'r'], ['path', { d: 'M72 76l20 12M128 76l-20 12M80 116l10-8 10 8 10-8 10 8' }, 'r'], ['rect', { x: 30, y: 158, w: 140, h: 24 }, 'r'], ['rect', { x: 38, y: 166, w: 80, h: 8 }, 'f']],
  // a monitor with a power bolt (PC Monitor)
  watt: [['rect', { x: 28, y: 36, w: 144, h: 100 }, 'r'], ['path', { d: 'M100 136v28M66 166h68' }, 'r'], ['path', { d: 'M108 48L76 92h20l-6 32 34-46h-22z' }, 'f'], ['path', { d: 'M108 48L76 92h20l-6 32 34-46h-22z' }, 'r']],
  // a microphone over a lyric line, part of it sung (Karaoke Maker)
  mic: [['rect', { x: 76, y: 18, w: 48, h: 78 }, 'f'], ['rect', { x: 76, y: 18, w: 48, h: 78 }, 'r'], ['path', { d: 'M58 76v8a42 40 0 0 0 84 0v-8M100 124v24M76 148h48' }, 'r'], ['path', { d: 'M30 178h84' }, 'r'], ['path', { d: 'M130 178h40' }, 'd']],
  drop: [['rect', { x: 70, y: 30, w: 60, h: 26 }, 'r'], ['path', { d: 'M100 56v22' }, 'r'], ['path', { d: 'M100 92c-14 18-20 28-20 38a20 20 0 0 0 40 0c0-10-6-20-20-38z' }, 'f'], ['path', { d: 'M40 170c20-24 40-24 60-24' }, 'r'], ['path', { d: 'M150 120a30 30 0 0 1 0 40M162 108a48 48 0 0 1 0 64' }, 'd']],
  pin: [['path', { d: 'M100 30c-26 0-44 20-44 44 0 32 44 76 44 76s44-44 44-76c0-24-18-44-44-44z' }, 'r'], ['circle', { cx: 100, cy: 74, r: 16 }, 'f'], ['ellipse', { cx: 100, cy: 168, rx: 50, ry: 10 }, 'd']],
  sprout: [['path', { d: 'M30 160h140M100 160V96' }, 'r'], ['path', { d: 'M100 110c-30 0-44-18-46-44 28 0 46 14 46 44z' }, 'f'], ['path', { d: 'M100 96c4-30 22-44 48-44 0 28-18 44-48 44z' }, 'r'], ['path', { d: 'M60 178h12M94 178h12M128 178h12' }, 'r']],
  page: [['rect', { x: 35, y: 45, w: 130, h: 110 }, 'r'], ['path', { d: 'M35 68h130' }, 'r'], ['rect', { x: 50, y: 82, w: 60, h: 40 }, 'f'], ['path', { d: 'M120 86h30M120 100h30M120 114h22M50 138h100' }, 'r']],
  chip: [['rect', { x: 60, y: 60, w: 80, h: 80 }, 'r'], ['path', { d: 'M75 60V40M100 60V40M125 60V40M75 160v-20M100 160v-20M125 160v-20M60 75H40M60 100H40M60 125H40M160 75h-20M160 100h-20M160 125h-20' }, 'r'], ['rect', { x: 82, y: 82, w: 36, h: 36 }, 'f']],
  net: [['circle', { cx: 100, cy: 100, r: 18 }, 'f'], ['circle', { cx: 40, cy: 50, r: 12 }, 'r'], ['circle', { cx: 160, cy: 50, r: 12 }, 'r'], ['circle', { cx: 40, cy: 150, r: 12 }, 'r'], ['circle', { cx: 160, cy: 150, r: 12 }, 'r'], ['path', { d: 'M50 58l36 30M150 58l-36 30M50 142l36-30M150 142l-36-30M52 50h96M52 150h96' }, 'r']],
  crosshair: [['circle', { cx: 100, cy: 100, r: 60 }, 'r'], ['path', { d: 'M100 20v50M100 130v50M20 100h50M130 100h50' }, 'r'], ['circle', { cx: 100, cy: 100, r: 8 }, 'f'], ['circle', { cx: 100, cy: 100, r: 84 }, 'd']],
  lanes: [['rect', { x: 30, y: 30, w: 140, h: 140 }, 'r'], ['path', { d: 'M30 170L170 30M50 170c0-80 40-120 120-120M30 150c80 0 120-40 120-120' }, 'r'], ['circle', { cx: 46, cy: 154, r: 12 }, 'f'], ['circle', { cx: 154, cy: 46, r: 12 }, 'f']],
  blade: [['path', { d: 'M150 30L70 130l-10 30 30-10L170 50z' }, 'r'], ['path', { d: 'M60 120l40 40M46 154l-16 16' }, 'r'], ['path', { d: 'M150 30l20 20-70 70-20-20z' }, 'f']],
  // a film reel: two spools and a strip
  reel: [['circle', { cx: 70, cy: 70, r: 40 }, 'r'], ['circle', { cx: 140, cy: 80, r: 30 }, 'r'], ['circle', { cx: 70, cy: 70, r: 12 }, 'f'], ['circle', { cx: 140, cy: 80, r: 9 }, 'f'], ['rect', { x: 40, y: 125, w: 120, h: 50 }, 'r'], ['path', { d: 'M160 135l25-12v54l-25-12M55 125v50M75 125v50M95 125v50' }, 'r']],
}

const CLS = { r: 'g-line', f: 'g-fill', d: 'g-line dash' }

function svgPart([kind, p, s], i) {
  const c = CLS[s]
  if (kind === 'path') return <path key={i} d={p.d} className={c} />
  if (kind === 'circle') return <circle key={i} cx={p.cx} cy={p.cy} r={p.r} className={c} />
  if (kind === 'ellipse') return <ellipse key={i} cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} className={c} />
  return <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx="6" className={c} />
}

export default function Glyph({ name, className = '' }) {
  return <svg viewBox="0 0 200 200" className={'glyph ' + className} aria-hidden="true">{GLYPHS[name].map(svgPart)}</svg>
}

// Draw a glyph onto a 2D canvas context, scaled so 200 units = size px, offset by ox/oy
export function drawGlyph(g, name, ox, oy, size, ink, red) {
  const k = size / 200
  g.save()
  g.translate(ox, oy)
  g.scale(k, k)
  g.lineWidth = 7
  g.lineCap = g.lineJoin = 'round'
  for (const [kind, p, s] of GLYPHS[name]) {
    const path = new Path2D()
    if (kind === 'path') path.addPath(new Path2D(p.d))
    else if (kind === 'circle') path.arc(p.cx, p.cy, p.r, 0, Math.PI * 2)
    else if (kind === 'ellipse') path.ellipse(p.cx, p.cy, p.rx, p.ry, 0, 0, Math.PI * 2)
    else path.rect(p.x, p.y, p.w, p.h)
    g.setLineDash(s === 'd' ? [8, 12] : [])
    if (s === 'f') { g.fillStyle = red; g.fill(path) } else { g.strokeStyle = ink; g.stroke(path) }
  }
  g.restore()
}
