import { useEffect, useState } from 'react'
import { Board, Tile } from './Bento.jsx'
import { PixelDuck, Arrow, Banig, Trace, Glyph } from './Ornament.jsx'
import { me, experience } from '../content.js'

export function useClock(tz) {
  const fmt = () => new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

// Placeholder portrait: a halftone bust until a real photo is added.
function Portrait() {
  return (
    <svg viewBox="0 0 200 260" className="portrait" role="img" aria-label="Portrait placeholder">
      <ellipse cx="100" cy="88" rx="46" ry="54" fill="url(#ht-ink)" />
      <path d="M20 260c4-62 40-92 80-92s76 30 80 92z" fill="url(#ht-ink)" />
      <path d="M58 70c6-34 30-46 54-44 24 2 40 18 38 44-12-14-30-20-50-18-18 2-30 8-42 18z" fill="url(#ht-red)" />
    </svg>
  )
}

export default function AboutGrid() {
  const time = useClock(me.tz)
  return [
    <section className="resolution" id="about" data-scene="about" key="about">
      <span className="hud sec-code">04 — resolution</span>
      <Board className="about-board" label="About Gerald" pin>
        <Tile c={0} r={0} w={7} h={3} tone="grey" className="name-tile">
          <h2 className="mega">{me.name.toUpperCase()}</h2>
          <PixelDuck size={130} className="name-flower" />
        </Tile>
        <Tile c={7} r={0} w={5} h={3} tone="tint" className="quote-tile">
          <Trace w={120} h={120} className="quote-trace" />
          <p className="quote">{me.quote}</p>
        </Tile>
        <Tile c={0} r={3} w={3} h={4} tone="clear" className="portrait-tile">
          <Portrait />
          <span className="mono soon">photo coming soon</span>
        </Tile>
        <Tile c={3} r={3} w={3} h={2} tone="clear" code={false} className="center"><Glyph size={110} /></Tile>
        <Tile c={6} r={3} w={1} h={1} tone="red" code={false} />
        <Tile c={7} r={3} w={5} h={1} tone="clear" code={false} className="center"><Banig w={360} h={60} /></Tile>
        <Tile c={3} r={5} w={3} h={2} tone="grey" className="role-tile">
          <p className="mono">{me.title}<br />{me.city}</p>
          <p className="mono clock">local time<br /><b>MNL {time}</b></p>
        </Tile>
        <Tile c={6} r={4} w={6} h={3} tone="ink" className="last-tile">
          <p className="mono lines">
            <b>{me.full.toUpperCase()}</b><br />
            {me.school}<br />
            <Arrow dir="right" /> {experience.role} · {experience.org}, {experience.when}
          </p>
          <h2 className="mega">{me.last.toUpperCase()}</h2>
        </Tile>
      </Board>
    </section>,
    <section className="resolution exp" key="exp" aria-label="Experience">
      <Board className="exp-board" label="Experience">
        <Tile c={0} r={0} w={4} h={2} tone="ink" code="experience">
          <h3 className="tile-title">{experience.role}</h3>
          <p className="mono">{experience.org} · {experience.place}</p>
        </Tile>
        <Tile c={4} r={0} w={8} h={2} tone="grey" code={experience.when}>
          <p className="tile-body">{experience.line}</p>
        </Tile>
      </Board>
    </section>,
  ]
}
