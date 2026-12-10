import { lite } from '../motion.jsx'
// Ornaments: the pixel duck icon, and halftone Filipino motifs (banig weave, baybayin) crossed with circuit traces.
// Shapes are filled with dot patterns so they read like print, in both themes.

export function HalftoneDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <pattern id="ht-ink" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="2.5" cy="2.5" r="1.45" className="ht-ink" />
        </pattern>
        <pattern id="ht-ink-lite" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="2.5" cy="2.5" r=".8" className="ht-ink" />
        </pattern>
        <pattern id="ht-red" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <circle cx="2.25" cy="2.25" r="1.35" className="ht-red" />
        </pattern>
      </defs>
    </svg>
  )
}

// The pixel duck (from Gerald's own drawing): the site's icon. Outline in ink, body filled, red eye.
const PD_INK = 'M10 1h3v1h-3zM15 1h2v1h-2zM10 2h1v1h-1zM13 2h2v1h-2zM16 2h1v1h-1zM9 3h1v1h-1zM17 3h1v1h-1zM4 4h5v1h-5zM18 4h1v1h-1zM3 5h1v1h-1zM9 5h1v1h-1zM18 5h1v1h-1zM2 6h1v1h-1zM10 6h1v1h-1zM18 6h1v1h-1zM2 7h1v1h-1zM10 7h1v1h-1zM18 7h1v1h-1zM2 8h1v1h-1zM18 8h1v1h-1zM2 9h4v1h-4zM18 9h1v1h-1zM2 10h1v1h-1zM6 10h1v1h-1zM18 10h1v1h-1zM1 11h1v1h-1zM6 11h4v1h-4zM18 11h1v1h-1zM1 12h1v1h-1zM6 12h4v1h-4zM18 12h1v1h-1zM1 13h1v1h-1zM5 13h1v1h-1zM18 13h1v1h-1zM1 14h4v1h-4zM17 14h1v1h-1zM1 15h1v1h-1zM17 15h1v1h-1zM1 16h1v1h-1zM16 16h1v1h-1zM2 17h1v1h-1zM15 17h1v1h-1zM2 18h1v1h-1zM14 18h1v1h-1zM3 19h2v1h-2zM12 19h2v1h-2zM5 20h7v1h-7z'
const PD_BODY = 'M11 2h2v1h-2zM15 2h1v1h-1zM10 3h7v1h-7zM9 4h9v1h-9zM4 5h5v1h-5zM10 5h8v1h-8zM3 6h7v1h-7zM11 6h7v1h-7zM3 7h7v1h-7zM11 7h7v1h-7zM3 8h15v1h-15zM6 9h2v1h-2zM9 9h9v1h-9zM3 10h3v1h-3zM7 10h11v1h-11zM2 11h4v1h-4zM10 11h8v1h-8zM2 12h4v1h-4zM10 12h8v1h-8zM2 13h3v1h-3zM6 13h12v1h-12zM5 14h12v1h-12zM2 15h15v1h-15zM2 16h14v1h-14zM3 17h12v1h-12zM3 18h11v1h-11zM5 19h7v1h-7z'
export function PixelDuck({ size = 32, className = '' }) {
  return (
    <svg viewBox="1 0 19 22" width={size} height={size * 22 / 19} className={'pduck ' + className} shapeRendering="crispEdges" aria-hidden="true">
      <path d={PD_BODY} className="pd-body" />
      <path d={PD_INK} className="pd-ink" />
      <path d="M8 9h1v1h-1z" className="pd-eye" />
    </svg>
  )
}

// A drawn nucleus: wobbling red core with hot spots, a wire shell and a few sparks. It is the i-dot of the
// opening and grows into the WebGL nucleus (and stands in for it in Framed mode, where there is no WebGL).
const NUC_SHELL = 'M93 -4L83 41M93 -4L1 96M83 41L63 71M83 41L-38 85M63 71L39 88M63 71L-79 60M39 88L1 96M39 88L-90 28M1 96L-38 85M1 96L-98 -24M-38 85L-79 60M-38 85L-76 -58M-79 60L-90 28M-79 60L-37 -85M-90 28L-98 -24M-90 28L-2 -95M-98 -24L-76 -58M-98 -24L21 -91M-76 -58L-37 -85M-76 -58L63 -77M-37 -85L-2 -95M-37 -85L86 -46M-2 -95L21 -91M-2 -95L93 -4M21 -91L63 -77M21 -91L83 41M63 -77L86 -46M63 -77L63 71M86 -46L93 -4M86 -46L39 88M56 24L0 59M56 24L93 -4M56 24L63 71M27 49L-50 36M27 49L63 71M27 49L1 96M0 59L-65 5M0 59L39 88M0 59L-38 85M-50 36L-47 -38M-50 36L-38 85M-50 36L-90 28M-65 5L-4 -67M-65 5L-90 28M-65 5L-76 -58M-47 -38L26 -59M-47 -38L-98 -24M-47 -38L-37 -85M-4 -67L66 -23M-4 -67L-37 -85M-4 -67L21 -91M26 -59L56 24M26 -59L21 -91M26 -59L86 -46M66 -23L27 49M66 -23L63 -77M66 -23L93 -4'
const NUC_SPARKS = [[-14,-66],[106,-8],[-106,36],[67,57],[116,18],[11,-70],[79,-47],[-40,-67],[-101,-33],[68,-64],[-118,12],[112,27],[-77,-61],[48,-60],[-90,47],[114,10],[53,56],[114,27],[76,48],[-97,47],[100,33],[-119,-23],[53,-68],[-20,67],[-79,58],[104,-17]]
export function NucleusMark({ className = '' }) {
  return (
    <svg viewBox="-100 -100 200 200" className={'nucleus-mark ' + className} overflow="visible" aria-hidden="true">
      <defs>
        {/* rim-lit like the WebGL nucleus: dark crimson inside, hot pink at the edge */}
        <radialGradient id="nuc-core" r="50%">
          <stop offset="0" stopColor="#6e0b14" />
          <stop offset=".45" stopColor="#a8121c" />
          <stop offset=".72" stopColor="#e3262f" />
          <stop offset=".88" stopColor="#ff7466" />
          <stop offset="1" stopColor="#ffd6ce" />
        </radialGradient>
        <filter id="nuc-wob" x="-35%" y="-35%" width="170%" height="170%">
          <feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="1" seed="4" result="n">
            {!lite && <animate attributeName="baseFrequency" values=".02;.03;.02" dur="10s" repeatCount="indefinite" />}
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="26" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="nuc-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.5" /></filter>
        <filter id="nuc-halo" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="16" /></filter>
      </defs>
      <circle r="108" className="nuc-halo" filter="url(#nuc-halo)" />
      <g filter="url(#nuc-wob)">
        <circle r="80" fill="url(#nuc-core)" />
        <g filter="url(#nuc-soft)" className="nuc-hot">
          <circle cx="-10" cy="10" r="15" /><circle cx="34" cy="-18" r="10" /><circle cx="-40" cy="-26" r="9" /><circle cx="18" cy="40" r="11" /><circle cx="-36" cy="34" r="7" /><circle cx="8" cy="-44" r="8" />
        </g>
      </g>
      <path d={NUC_SHELL} className="nuc-shell" />
      <g className="nuc-sparks">{NUC_SPARKS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 1.2 : 2} />)}</g>
    </svg>
  )
}

// A drawn arrow (instead of the ↗ ↓ text glyphs, which some systems render as emoji)
const TURN = { right: 0, ne: -45, down: 90, up: -90 }
export function Arrow({ dir = 'ne', className = '' }) {
  return (
    <svg viewBox="0 0 12 12" className={'arrow ' + className} style={{ rotate: TURN[dir] + 'deg' }} aria-hidden="true">
      <path d="M1.5 6H10M6.5 2.5 10 6 6.5 9.5" />
    </svg>
  )
}

export function Banig({ w = 220, h = 90, className = '' }) {
  // A woven band of diamonds, like the border of a banig mat
  const n = Math.floor(w / 22)
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} className={'orn ' + className} aria-hidden="true">
      <path d={`M0 6H${w}M0 ${h - 6}H${w}`} className="orn-line" />
      {Array.from({ length: n }, (_, i) => {
        const x = i * 22 + 11
        return (
          <g key={i}>
            <path d={`M${x} 14 L${x + 11} ${h / 2} L${x} ${h - 14} L${x - 11} ${h / 2}Z`} fill={i % 3 === 1 ? 'url(#ht-red)' : 'url(#ht-ink)'} />
            <path d={`M${x} ${h / 2 - 8} L${x + 4} ${h / 2} L${x} ${h / 2 + 8} L${x - 4} ${h / 2}Z`} className="orn-cut" />
          </g>
        )
      })}
    </svg>
  )
}

export function Trace({ w = 200, h = 200, className = '' }) {
  return (
    <svg viewBox="0 0 200 200" width={w} height={h} className={'orn ' + className} aria-hidden="true">
      <path d="M10 40H70L100 70V130L130 160H190M10 100H50L70 120V190M100 10V40M150 10V60L170 80V120" className="orn-line dash" />
      {[[70, 40], [100, 130], [130, 160], [50, 100], [150, 60], [170, 120], [100, 40]].map(([x, y]) => (
        <circle key={x + '-' + y} cx={x} cy={y} r="6" fill="url(#ht-red)" className="orn-line" />
      ))}
    </svg>
  )
}

// Baybayin "ka" glyph-like brush shape, stylised (decorative, not a spelling)
export function Glyph({ size = 120, className = '' }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={'orn ' + className} aria-hidden="true">
      <path d="M20 70 C 30 30, 60 30, 62 58 C 64 86, 96 88, 104 54 L 108 62 C 100 100, 56 104, 50 70 C 46 50, 32 52, 28 76Z" fill="url(#ht-ink)" />
      <circle cx="62" cy="22" r="8" fill="url(#ht-red)" />
    </svg>
  )
}
